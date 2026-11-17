(() => {
    'use strict';

    const { election, positions, candidates } = window.BALLOT;
    const profiles = window.BALLOT.profiles || {};
    const STORAGE_KEY = 'kuaa-ballot-2026';

    /* ---------- Data ---------- */
    const candidatesByPosition = new Map(positions.map((position) => [position.id, []]));
    candidates.forEach((candidate) => candidatesByPosition.get(candidate.position)?.push(candidate));
    const candidateById = new Map(candidates.map((candidate) => [candidate.id, candidate]));
    const positionById = new Map(positions.map((position) => [position.id, position]));

    const capacityOf = (position) => Math.min(position.seats, candidatesByPosition.get(position.id).length);
    const totalSelectable = positions.reduce((sum, position) => sum + capacityOf(position), 0);

    /* ---------- State ---------- */
    const state = { selected: new Set(), filter: 'all', query: '', voterName: '' };

    const storage = {
        load() {
            try {
                const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
                (saved.selected || []).filter((id) => candidateById.has(id)).forEach((id) => state.selected.add(id));
                state.voterName = saved.voterName || '';
            } catch (error) { /* storage unavailable: start empty */ }
        },
        save() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify({ selected: [...state.selected], voterName: state.voterName }));
            } catch (error) { /* storage unavailable: selections last for this visit only */ }
        },
    };

    const selectedIn = (positionId) => candidatesByPosition.get(positionId).filter((candidate) => state.selected.has(candidate.id));

    /* ---------- Helpers ---------- */
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const normalise = (value) => String(value ?? '').toLowerCase();

    const initialsOf = (name) => {
        const skip = /^(dr|md|mohd|prof|mr|mrs|ms|s|m|a\.k\.m)\.?$/i;
        const words = name.replace(/\(.*?\)/g, '').split(/\s+/).filter((word) => word && !skip.test(word));
        return (words.slice(0, 2).map((word) => word[0]).join('') || name[0] || '?').toUpperCase();
    };

    const highlight = (text, query) => {
        const safe = escapeHtml(text);
        if (!query) { return safe; }
        return safe.replace(new RegExp(`(${escapeRegExp(escapeHtml(query))})`, 'ig'), '<mark>$1</mark>');
    };

    const photoHtml = (candidate, className = 'photo') => candidate.photo
        ? `<img class="${className}" src="${escapeHtml(candidate.photo)}" alt="" loading="lazy" data-initials="${escapeHtml(initialsOf(candidate.name))}">`
        : `<span class="avatar">${escapeHtml(initialsOf(candidate.name))}</span>`;

    const swapBrokenPhotos = (root) => {
        $$('img[data-initials]', root).forEach((img) => {
            img.addEventListener('error', () => {
                const avatar = document.createElement('span');
                avatar.className = 'avatar';
                avatar.textContent = img.dataset.initials;
                img.replaceWith(avatar);
            }, { once: true });
        });
    };

    let toastTimer;
    const toast = (message) => {
        const el = $('#toast');
        el.textContent = message;
        el.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2800);
    };

    const toBanglaDigits = (value) => String(value).replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[digit]);

    /* ---------- Render ballot ---------- */
    const checkSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const eyeSvg = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>';

    const renderCard = (candidate) => {
        const meta = [
            candidate.discipline && escapeHtml(candidate.discipline),
            candidate.studentId && `ID <b>${escapeHtml(candidate.studentId)}</b>`,
        ].filter(Boolean).join(' · ');

        return `
            <div class="card" data-id="${candidate.id}">
                <label class="card__select">
                    <input type="checkbox" value="${candidate.id}" aria-label="${escapeHtml(candidate.name)}">
                    <span class="check">${checkSvg}</span>
                    ${photoHtml(candidate)}
                    <span class="info">
                        <span class="name" data-field="name">${escapeHtml(candidate.name)}</span>
                        ${candidate.nameBn ? `<span class="name-bn">${escapeHtml(candidate.nameBn)}</span>` : ''}
                        ${meta ? `<span class="meta">${meta}</span>` : ''}
                        ${candidate.profession ? `<span class="job" title="${escapeHtml(candidate.profession)}">${escapeHtml(candidate.profession)}</span>` : ''}
                    </span>
                </label>
                <button type="button" class="card__view" data-view="${candidate.id}" aria-label="View details of ${escapeHtml(candidate.name)}" title="View details">${eyeSvg}</button>
            </div>`;
    };

    const renderBallot = () => {
        $('#positions').innerHTML = positions.map((position) => {
            const list = candidatesByPosition.get(position.id);
            const body = list.length
                ? `<div class="grid">${list.map(renderCard).join('')}</div>`
                : '<p class="position__empty">No candidate listed for this post yet.</p>';
            const rule = position.seats > 1 ? `Choose up to ${position.seats}` : 'Choose 1';

            return `
                <section class="position" id="pos-${position.id}" data-position="${position.id}" aria-labelledby="title-${position.id}">
                    <header class="position__head">
                        <h2 class="position__title" id="title-${position.id}">${escapeHtml(position.name)}<span class="position__title-bn">${escapeHtml(position.nameBn)}</span></h2>
                        <div class="position__meta">
                            <span class="pill">${rule}</span>
                            <span class="pill pill--count" data-pos-count>0 / ${capacityOf(position)}</span>
                        </div>
                    </header>
                    ${body}
                </section>`;
        }).join('');

        $('#jump-nav').innerHTML = positions
            .filter((position) => capacityOf(position) > 0)
            .map((position) => `<a href="#pos-${position.id}" data-jump="${position.id}"><span class="dot"></span>${escapeHtml(position.name.replace('Assistant Secretary, ', 'Asst. ').replace(" (KU Teachers' Quota)", ' (Teachers)'))}</a>`)
            .join('');

        swapBrokenPhotos($('#positions'));
    };

    /* ---------- Update UI from state ---------- */
    const update = () => {
        const count = state.selected.size;
        const percent = totalSelectable ? Math.round((count / totalSelectable) * 100) : 0;

        $$('[data-count]').forEach((el) => { el.textContent = count; });
        $$('[data-total]').forEach((el) => { el.textContent = totalSelectable; });
        $$('.progress__bar').forEach((bar) => { bar.style.width = `${percent}%`; });
        $('.progress__track').setAttribute('aria-valuenow', String(percent));

        let pendingPosts = 0;
        positions.forEach((position) => {
            const capacity = capacityOf(position);
            const chosen = selectedIn(position.id).length;
            const isFull = chosen >= position.seats;
            const isDone = capacity > 0 && chosen >= capacity;
            if (capacity > 0 && !isDone) { pendingPosts += 1; }

            const section = $(`#pos-${position.id}`);
            section.classList.toggle('is-done', isDone);
            $('[data-pos-count]', section).textContent = `${chosen} / ${capacity}`;

            $$('.card', section).forEach((card) => {
                const isSelected = state.selected.has(card.dataset.id);
                card.classList.toggle('is-selected', isSelected);
                card.classList.toggle('is-locked', !isSelected && isFull && position.seats > 1);
                $('input', card).checked = isSelected;
            });

            const jump = $(`[data-jump="${position.id}"]`);
            if (jump) {
                jump.classList.toggle('is-done', isDone);
                jump.classList.toggle('is-partial', chosen > 0 && !isDone);
            }
        });

        $('#action-hint').textContent = count === 0
            ? 'Tick candidates to build your ballot'
            : pendingPosts ? `selected · ${pendingPosts} post${pendingPosts > 1 ? 's' : ''} pending` : 'selected · all posts complete';
        $$('#open-review, .action-bar [data-export]').forEach((button) => { button.disabled = count === 0; });

        applyFilters();
    };

    const applyFilters = () => {
        const query = normalise(state.query.trim());
        let visibleCards = 0;

        positions.forEach((position) => {
            const section = $(`#pos-${position.id}`);
            const capacity = capacityOf(position);
            const positionMatches = query && normalise(`${position.name} ${position.nameBn}`).includes(query);
            const isPending = capacity > 0 && selectedIn(position.id).length < capacity;
            let sectionVisible = 0;

            $$('.card', section).forEach((card) => {
                const candidate = candidateById.get(card.dataset.id);
                const haystack = normalise([candidate.name, candidate.nameBn, candidate.studentId, candidate.discipline, candidate.profession].join(' '));
                const matchesQuery = !query || positionMatches || haystack.includes(query);
                const matchesFilter = state.filter === 'all'
                    || (state.filter === 'selected' && state.selected.has(candidate.id))
                    || (state.filter === 'pending' && isPending);
                const visible = matchesQuery && matchesFilter;

                card.hidden = !visible;
                $('[data-field="name"]', card).innerHTML = highlight(candidate.name, visible ? state.query.trim() : '');
                if (visible) { sectionVisible += 1; }
            });

            const showEmptyPost = capacity === 0 && state.filter === 'all' && (!query || positionMatches);
            section.hidden = sectionVisible === 0 && !showEmptyPost;
            visibleCards += sectionVisible;
        });

        $('#empty-results').hidden = visibleCards > 0;
        $('#empty-results').textContent = state.filter === 'selected' && !query
            ? 'You have not selected anyone yet.'
            : state.filter === 'pending' && !query ? 'Every post is complete. Well done!' : 'No candidates match your search.';
    };

    /* ---------- Interactions ---------- */
    /** Selects or deselects a candidate, respecting seat limits. Returns false when the change was refused. */
    const setSelected = (candidate, wantSelected) => {
        const position = positionById.get(candidate.position);

        if (!wantSelected) {
            state.selected.delete(candidate.id);
        } else {
            const chosen = selectedIn(position.id);
            if (chosen.length >= position.seats) {
                if (position.seats === 1) {
                    chosen.forEach((other) => state.selected.delete(other.id));
                    toast(`${position.name}: switched to ${candidate.name}`);
                } else {
                    toast(`You can choose up to ${position.seats} for ${position.name}. Untick one first.`);
                    return false;
                }
            }
            state.selected.add(candidate.id);
        }

        storage.save();
        update();
        return true;
    };

    const onToggle = (input) => {
        if (!setSelected(candidateById.get(input.value), input.checked)) { input.checked = false; }
    };

    /* ---------- Candidate profile dialog ---------- */
    const PROFILE_SECTIONS = [
        { key: 'education', title: 'Education', icon: '<path d="M2 9l10-5 10 5-10 5L2 9z M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' },
        { key: 'career', title: 'Profession & career', icon: '<path d="M3 8h18v11H3z M9 8V5h6v3 M3 13h18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' },
        { key: 'affiliations', title: 'Affiliations & activities', icon: '<circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5 M16 5.2a3 3 0 010 5.6 M18 13.8c1.8.6 3 2.3 3 5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
        { key: 'highlights', title: 'Achievements & highlights', icon: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' },
    ];

    let profileId = null;

    const renderProfileToggle = () => {
        const candidate = candidateById.get(profileId);
        const isSelected = state.selected.has(candidate.id);
        const button = $('#profile-toggle');
        button.classList.toggle('btn--primary', !isSelected);
        button.classList.toggle('btn--selected', isSelected);
        button.setAttribute('aria-pressed', String(isSelected));
        button.innerHTML = isSelected
            ? `${checkSvg.replace('stroke="#fff"', 'stroke="currentColor"')}<span>Selected · tap to remove</span>`
            : '<span>Select this candidate</span>';
    };

    const openProfile = (id) => {
        const candidate = candidateById.get(id);
        if (!candidate) { return; }
        profileId = id;

        const position = positionById.get(candidate.position);
        const profile = profiles[id] || {};

        $('#profile-photo').innerHTML = photoHtml(candidate, 'profile__img');
        swapBrokenPhotos($('#profile-photo'));
        $('#profile-post').innerHTML = `${escapeHtml(position.name)} <span class="bn">${escapeHtml(position.nameBn)}</span>`;
        $('#profile-name').textContent = candidate.name;
        $('#profile-name-bn').textContent = candidate.nameBn || '';
        $('#profile-name-bn').hidden = !candidate.nameBn;
        $('#profile-chips').innerHTML = [
            candidate.studentId && `<span class="chip">Student ID <b>${escapeHtml(candidate.studentId)}</b></span>`,
            candidate.discipline && `<span class="chip">${escapeHtml(candidate.discipline)}</span>`,
        ].filter(Boolean).join('');

        const sections = PROFILE_SECTIONS
            .filter((section) => (profile[section.key] || []).length)
            .map((section) => `
                <section class="profile__section">
                    <h3><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">${section.icon}</svg>${section.title}</h3>
                    <ul>${profile[section.key].map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
                </section>`)
            .join('');

        $('#profile-body').innerHTML = sections || `
            <section class="profile__section">
                <h3>Profession</h3>
                <p>${escapeHtml(candidate.profession || 'No further details were provided for this candidate.')}</p>
            </section>`;
        $('#profile-body').scrollTop = 0;

        const index = candidates.indexOf(candidate);
        $('#profile-counter').textContent = `${index + 1} / ${candidates.length}`;
        $('#profile-prev').disabled = index === 0;
        $('#profile-next').disabled = index === candidates.length - 1;

        renderProfileToggle();

        const dialog = $('#profile');
        if (!dialog.open) { dialog.showModal(); }
    };

    const stepProfile = (delta) => {
        const index = candidates.indexOf(candidateById.get(profileId)) + delta;
        if (candidates[index]) { openProfile(candidates[index].id); }
    };

    const bindEvents = () => {
        $('#positions').addEventListener('change', (event) => {
            if (event.target.matches('.card input')) { onToggle(event.target); }
        });

        $('#positions').addEventListener('click', (event) => {
            const viewButton = event.target.closest('[data-view]');
            if (viewButton) { openProfile(viewButton.dataset.view); }
        });

        const profileDialog = $('#profile');
        profileDialog.addEventListener('click', (event) => {
            // Clicking the dimmed backdrop (the dialog element itself) closes it.
            if (event.target === profileDialog || event.target.closest('[data-close-profile]')) { profileDialog.close(); }
        });
        profileDialog.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowLeft') { stepProfile(-1); }
            if (event.key === 'ArrowRight') { stepProfile(1); }
        });
        $('#profile-prev').addEventListener('click', () => stepProfile(-1));
        $('#profile-next').addEventListener('click', () => stepProfile(1));
        $('#profile-toggle').addEventListener('click', () => {
            const candidate = candidateById.get(profileId);
            setSelected(candidate, !state.selected.has(candidate.id));
            renderProfileToggle();
        });

        let searchTimer;
        $('#search').addEventListener('input', (event) => {
            clearTimeout(searchTimer);
            searchTimer = setTimeout(() => { state.query = event.target.value; applyFilters(); }, 120);
        });

        $$('.segmented button').forEach((button) => button.addEventListener('click', () => {
            state.filter = button.dataset.filter;
            $$('.segmented button').forEach((other) => {
                other.classList.toggle('is-active', other === button);
                other.setAttribute('aria-pressed', String(other === button));
            });
            applyFilters();
        }));

        $('#clear-all').addEventListener('click', () => {
            if (!state.selected.size) { return; }
            if (window.confirm('Clear all your selections?')) {
                state.selected.clear();
                storage.save();
                update();
                toast('All selections cleared');
            }
        });

        $('#jump-nav').addEventListener('click', (event) => {
            const link = event.target.closest('a[data-jump]');
            if (link && $(`#pos-${link.dataset.jump}`).hidden) {
                state.filter = 'all';
                state.query = '';
                $('#search').value = '';
                $$('.segmented button').forEach((b) => b.classList.toggle('is-active', b.dataset.filter === 'all'));
                applyFilters();
            }
        });

        $('#open-review').addEventListener('click', openReview);

        $('#voter-name').addEventListener('input', (event) => {
            state.voterName = event.target.value.trim();
            storage.save();
        });

        document.addEventListener('click', (event) => {
            const button = event.target.closest('[data-export]');
            if (!button || button.disabled) { return; }
            const action = button.dataset.export;
            if (action === 'pdf') { exportPdf(button); }
            if (action === 'excel') { exportExcel(); }
            if (action === 'print') { printSheet(); }
        });

        const toolbar = $('.toolbar');
        const onScroll = () => toolbar.classList.toggle('is-stuck', toolbar.getBoundingClientRect().top <= 0);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    };

    /* ---------- Review dialog ---------- */
    const ballotRows = () => positions
        .filter((position) => capacityOf(position) > 0)
        .map((position) => ({ position, chosen: selectedIn(position.id), capacity: capacityOf(position) }));

    const openReview = () => {
        const rows = ballotRows();
        const pending = rows.filter((row) => row.chosen.length < row.capacity);
        const donePosts = rows.length - pending.length;

        $('#review-sub').textContent = `${state.selected.size} of ${totalSelectable} selections · ${donePosts} of ${rows.length} posts complete`;
        $('#voter-name').value = state.voterName;

        const warning = $('#review-warning');
        warning.hidden = pending.length === 0;
        warning.textContent = `${pending.length} post${pending.length > 1 ? 's are' : ' is'} not complete yet. You can still download; unfilled posts will be marked on your sheet.`;

        $('#review-list').innerHTML = rows.map(({ position, chosen, capacity }) => `
            <li>
                <span class="r-pos">${escapeHtml(position.name)}<small>${chosen.length} / ${capacity}</small></span>
                <span class="r-names">${chosen.length
                    ? chosen.map((candidate) => `<span>${escapeHtml(candidate.name)}</span>`).join('')
                    : '<span class="r-missing">Not selected</span>'}</span>
            </li>`).join('');

        $('#review').showModal();
    };

    /* ---------- Printable sheet ---------- */
    const generatedAt = () => new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    const buildSheet = ({ withPhotos = true } = {}) => {
        const rows = ballotRows();
        const donePosts = rows.filter((row) => row.chosen.length >= row.capacity).length;
        let serial = 0;

        const body = rows.map(({ position, chosen, capacity }) => {
            const group = `<tr class="group"><td colspan="${withPhotos ? 6 : 5}">${escapeHtml(position.name)}<small>${escapeHtml(position.nameBn)}</small><span class="seats">${chosen.length} / ${capacity}</span></td></tr>`;
            if (!chosen.length) {
                return `${group}<tr class="missing"><td></td><td colspan="${withPhotos ? 5 : 4}">No candidate selected</td></tr>`;
            }
            return group + chosen.map((candidate) => {
                serial += 1;
                return `<tr>
                    <td class="sl">${serial}</td>
                    ${withPhotos ? `<td class="ph">${photoHtml(candidate, 'photo-sm')}</td>` : ''}
                    <td class="nm"><b>${escapeHtml(candidate.name)}</b>${candidate.nameBn ? `<span>${escapeHtml(candidate.nameBn)}</span>` : ''}</td>
                    <td>${escapeHtml(candidate.studentId || '—')}</td>
                    <td>${escapeHtml(candidate.discipline || '—')}</td>
                    <td class="box"><i></i></td>
                </tr>`;
            }).join('');
        }).join('');

        const sheet = document.createElement('div');
        sheet.className = 'sheet';
        sheet.innerHTML = `
            <div class="sheet__head">
                <div>
                    <p class="sheet__eyebrow">${escapeHtml(election.organisation)}</p>
                    <h1 class="sheet__title">${escapeHtml(election.title.replace(/\s*\d{4}$/, ''))} <span>${escapeHtml((election.title.match(/\d{4}$/) || [''])[0])}</span> · My Ballot</h1>
                </div>
                <div class="sheet__meta">
                    ${state.voterName ? `<strong>${escapeHtml(state.voterName)}</strong>` : ''}
                    Generated ${escapeHtml(generatedAt())}
                </div>
            </div>
            <div class="sheet__summary">
                <div class="sheet__stat"><b>${state.selected.size} / ${totalSelectable}</b><span>Candidates selected</span></div>
                <div class="sheet__stat"><b>${donePosts} / ${rows.length}</b><span>Posts complete</span></div>
                <div class="sheet__stat"><b>${election.totalPositions}</b><span>Total positions</span></div>
            </div>
            <table>
                <thead><tr>
                    <th class="sl">#</th>${withPhotos ? '<th></th>' : ''}<th>Candidate</th><th>Student ID</th><th>Discipline</th><th title="Tick on voting day">✓</th>
                </tr></thead>
                <tbody>${body}</tbody>
            </table>
            <div class="sheet__foot">
                <span>Personal planning sheet — not an official ballot paper.</span>
                <span>${escapeHtml(election.title)}</span>
            </div>`;

        $$('img.photo-sm', sheet).forEach((img) => img.removeAttribute('loading'));
        swapBrokenPhotos(sheet);
        return sheet;
    };

    const fileBase = () => {
        const slug = state.voterName.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
        return `KUAA-2026-My-Ballot${slug ? `-${slug}` : ''}`;
    };

    const waitForImages = (root) => Promise.all($$('img', root).map((img) => (img.complete
        ? Promise.resolve()
        : new Promise((resolve) => { img.addEventListener('load', resolve, { once: true }); img.addEventListener('error', resolve, { once: true }); }))));

    /* ---------- Exports ---------- */
    const exportPdf = async (button) => {
        if (!window.html2pdf) {
            toast('PDF tool could not load. Check your connection, or use Print → Save as PDF.');
            return;
        }

        const label = button.innerHTML;
        button.disabled = true;
        button.textContent = 'Preparing PDF…';

        const sheet = buildSheet({ withPhotos: location.protocol !== 'file:' });
        sheet.classList.add('sheet--pdf');

        try {
            await document.fonts?.ready;
            await waitForImages(sheet);
            await window.html2pdf()
                .set({
                    margin: [12, 12, 14, 12],
                    filename: `${fileBase()}.pdf`,
                    image: { type: 'jpeg', quality: 0.95 },
                    html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', scrollX: 0, scrollY: 0 },
                    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
                    pagebreak: { mode: ['css', 'legacy'], avoid: ['tr'] },
                })
                .from(sheet)
                .toPdf()
                .get('pdf')
                .then((pdf) => {
                    const pages = pdf.internal.getNumberOfPages();
                    for (let page = 1; page <= pages; page += 1) {
                        pdf.setPage(page);
                        pdf.setFontSize(8);
                        pdf.setTextColor(120);
                        pdf.text(`Page ${page} of ${pages}`, pdf.internal.pageSize.getWidth() - 12, pdf.internal.pageSize.getHeight() - 6, { align: 'right' });
                    }
                })
                .save();
            toast('PDF downloaded');
        } catch (error) {
            console.error(error);
            toast('Could not create the PDF. Try Print → Save as PDF instead.');
        } finally {
            button.disabled = false;
            button.innerHTML = label;
        }
    };

    const exportExcel = () => {
        if (!window.XLSX) {
            toast('Excel tool could not load. Check your internet connection and try again.');
            return;
        }

        const header = ['#', 'Post', 'Post (Bangla)', 'Candidate', 'Candidate (Bangla)', 'Student ID', 'Discipline', 'Profession'];
        const data = [];
        let serial = 0;
        ballotRows().forEach(({ position, chosen }) => {
            if (!chosen.length) {
                data.push(['', position.name, position.nameBn, 'Not selected', '', '', '', '']);
                return;
            }
            chosen.forEach((candidate) => {
                serial += 1;
                data.push([serial, position.name, position.nameBn, candidate.name, candidate.nameBn, candidate.studentId, candidate.discipline, candidate.profession]);
            });
        });

        const titleRows = [
            [`${election.title} — My Ballot`],
            [state.voterName ? `Prepared by: ${state.voterName}` : 'Personal planning sheet — not an official ballot paper'],
            [`Generated: ${generatedAt()} · ${state.selected.size} of ${totalSelectable} candidates selected`],
            [],
        ];

        const sheet = window.XLSX.utils.aoa_to_sheet([...titleRows, header, ...data]);
        sheet['!cols'] = [{ wch: 5 }, { wch: 40 }, { wch: 30 }, { wch: 40 }, { wch: 34 }, { wch: 12 }, { wch: 36 }, { wch: 60 }];
        sheet['!merges'] = [0, 1, 2].map((row) => ({ s: { r: row, c: 0 }, e: { r: row, c: header.length - 1 } }));
        sheet['!autofilter'] = { ref: window.XLSX.utils.encode_range({ s: { r: titleRows.length, c: 0 }, e: { r: titleRows.length + data.length, c: header.length - 1 } }) };

        const workbook = window.XLSX.utils.book_new();
        window.XLSX.utils.book_append_sheet(workbook, sheet, 'My Ballot');
        window.XLSX.writeFile(workbook, `${fileBase()}.xlsx`);
        toast('Excel file downloaded');
    };

    const printSheet = () => {
        const root = $('#print-root');
        root.replaceChildren(buildSheet());
        waitForImages(root).then(() => window.print());
    };

    /* ---------- Boot ---------- */
    storage.load();
    renderBallot();
    bindEvents();
    update();

    $$('.steps__num').forEach((el, index) => { el.textContent = toBanglaDigits(index + 1); });
})();
