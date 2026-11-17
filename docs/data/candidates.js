/**
 * KUAA Election 2026 — ballot data.
 *
 * To add or edit candidates, change the arrays below. No build step is needed.
 *  - positions: `seats` is how many candidates a voter may pick for that post.
 *  - candidates: `position` must match a position `id`. `photo` is relative to /docs.
 *    Leave `photo` empty to show an initials avatar instead.
 */
window.BALLOT = {
    election: {
        title: 'KUAA Election 2026',
        organisation: 'Khulna University Alumni Association',
        totalPositions: 50,
    },

    positions: [
        { id: 'president', name: 'President', nameBn: 'সভাপতি', seats: 1 },
        { id: 'vice-president', name: 'Vice President', nameBn: 'সহ-সভাপতি', seats: 5 },
        { id: 'general-secretary', name: 'General Secretary', nameBn: 'সাধারণ সম্পাদক', seats: 1 },
        { id: 'joint-secretary', name: 'Joint Secretary', nameBn: 'যুগ্ম সম্পাদক', seats: 2 },
        { id: 'organizing-secretary', name: 'Organizing Secretary', nameBn: 'সাংগঠনিক সম্পাদক', seats: 3 },
        { id: 'treasurer', name: 'Treasurer', nameBn: 'কোষাধ্যক্ষ', seats: 1 },
        { id: 'office-secretary', name: 'Office Management Secretary', nameBn: 'দপ্তর সম্পাদক', seats: 1 },
        { id: 'asst-office-secretary', name: 'Assistant Secretary, Office Management', nameBn: 'সহ-দপ্তর সম্পাদক', seats: 1 },
        { id: 'pr-secretary', name: 'Public Relations Secretary', nameBn: 'জনসংযোগ সম্পাদক', seats: 1 },
        { id: 'asst-pr-secretary', name: 'Assistant Secretary, Public Relations', nameBn: 'সহ-জনসংযোগ সম্পাদক', seats: 1 },
        { id: 'literature-secretary', name: 'Literature & Publication Secretary', nameBn: 'সাহিত্য ও প্রকাশনা সম্পাদক', seats: 1 },
        { id: 'asst-literature-secretary', name: 'Assistant Secretary, Literature & Publication', nameBn: 'সহ-সাহিত্য ও প্রকাশনা সম্পাদক', seats: 1 },
        { id: 'sports-secretary', name: 'Sports & Cultural Secretary', nameBn: 'ক্রীড়া ও সাংস্কৃতিক সম্পাদক', seats: 1 },
        { id: 'asst-sports-secretary', name: 'Assistant Secretary, Sports & Culture', nameBn: 'সহ-ক্রীড়া ও সাংস্কৃতিক সম্পাদক', seats: 1 },
        { id: 'women-affairs-secretary', name: 'Women Affairs Secretary', nameBn: 'মহিলা বিষয়ক সম্পাদক', seats: 1 },
        { id: 'student-affairs-secretary', name: 'Student Affairs Secretary', nameBn: 'ছাত্র বিষয়ক সম্পাদক', seats: 1 },
        { id: 'asst-student-affairs-secretary', name: 'Assistant Secretary, Student Affairs', nameBn: 'সহ-ছাত্র বিষয়ক সম্পাদক', seats: 1 },
        { id: 'it-secretary', name: 'Information & Technology Secretary', nameBn: 'তথ্য ও প্রযুক্তি সম্পাদক', seats: 1 },
        { id: 'asst-it-secretary', name: 'Assistant Secretary, Information & Technology', nameBn: 'সহ-তথ্য ও প্রযুক্তি সম্পাদক', seats: 1 },
        { id: 'social-welfare-secretary', name: 'Social Welfare Secretary', nameBn: 'সমাজকল্যাণ সম্পাদক', seats: 1 },
        { id: 'asst-social-welfare-secretary', name: 'Assistant Secretary, Social Welfare', nameBn: 'সহ-সমাজকল্যাণ সম্পাদক', seats: 1 },
        { id: 'executive-member', name: 'Executive Member', nameBn: 'কার্যনির্বাহী সদস্য', seats: 17 },
        { id: 'executive-member-teacher', name: "Executive Member (KU Teachers' Quota)", nameBn: 'কার্যনির্বাহী সদস্য (শিক্ষক কোটা)', seats: 5 },
    ],

    candidates: [
        { id: 'c01', position: 'president', name: 'Dr. Md. Iftakharul Alam', nameBn: 'ড. মোঃ ইফতেখারুল আলম', studentId: '970609', discipline: 'Fisheries & Marine Resource Technology', profession: 'BCS (Fisheries), 24th BCS · Project Director, ASEAN-Bangladesh Aquaculture & Fisheries Project', photo: 'photos/01.jpg' },

        { id: 'c02', position: 'vice-president', name: 'S M Ariful Islam (Kochi)', nameBn: 'এস এম আরিফুল ইসলাম (কচি)', studentId: '940418', discipline: 'Urban & Rural Planning', profession: 'Member Secretary, PGD Courses, Bangladesh Institute of Management (BIM)', photo: 'photos/02.jpg' },
        { id: 'c03', position: 'vice-president', name: 'Shayka Imam Shanta', nameBn: 'শায়কা ইমাম শান্তা', studentId: '950116', discipline: 'Architecture', profession: 'Founder & CEO, Shayka Shanta Associates', photo: 'photos/03.jpg' },
        { id: 'c04', position: 'vice-president', name: 'Md. Jahidul Hasan Ruhin', nameBn: 'মোঃ জাহিদুল হাসান রুহীন', studentId: '980630', discipline: 'Fisheries & Marine Resource Technology', profession: 'District Fisheries Officer, Bagerhat', photo: 'photos/04.jpg' },
        { id: 'c05', position: 'vice-president', name: 'Mohd. Israil Hossain', nameBn: 'মোঃ ইসরাইল হোসেন', studentId: '980717', discipline: 'Biotechnology & Genetic Engineering', profession: 'Joint Secretary, Ministry of Health & Family Welfare', photo: 'photos/05.jpg' },
        { id: 'c06', position: 'vice-president', name: 'Md. Jahed Pervez Chowdhury', nameBn: 'মোঃ জাহেদ পারভেজ চৌধুরী', studentId: '990324', discipline: 'Business Administration', profession: 'Deputy Police Commissioner, DMP', photo: 'photos/06.jpg' },

        { id: 'c07', position: 'general-secretary', name: 'Abul Kalam Mohammad Nazmul Islam (Nayan)', nameBn: 'আবুল কালাম মোহাম্মদ নাজমুল ইসলাম (নয়ন)', studentId: '000341', discipline: 'Business Administration', profession: 'Owner, Go Kidz Playzone · Ex Chief Commercial Officer, Axentec PLC', photo: 'photos/07.jpg' },

        { id: 'c08', position: 'joint-secretary', name: 'Subroto Guha', nameBn: 'সুব্রত গুহ', studentId: '010723', discipline: 'Biotechnology & Genetic Engineering', profession: 'Sr. Business Development Manager, Corning Incorporated', photo: 'photos/08.jpg' },
        { id: 'c09', position: 'joint-secretary', name: 'Md Rejaur Rahman', nameBn: 'মোঃ রেজাউর রহমান', studentId: '030413', discipline: 'Urban & Rural Planning', profession: 'Managing Director, Geo Planning for Advanced Development (GPAD) Ltd', photo: 'photos/09.jpg' },

        { id: 'c10', position: 'organizing-secretary', name: 'Md. Rashidul Islam', nameBn: 'মোঃ রাশেদুল ইসলাম', studentId: '010805', discipline: 'Agrotechnology', profession: 'Manager – Business Operation (Pusti), T.K Group', photo: 'photos/10.jpg' },
        { id: 'c11', position: 'organizing-secretary', name: 'Md. Shahidul Islam (Shahid)', nameBn: 'মোঃ শহিদুল ইসলাম (শহিদ)', studentId: '081638', discipline: 'Sociology', profession: 'Assistant Controller of Examinations, Khulna University', photo: 'photos/11.jpg' },
        { id: 'c12', position: 'organizing-secretary', name: 'Md. Zahidul Haque', nameBn: 'মোঃ জাহিদুল হক', studentId: '010348', discipline: 'Business Administration', profession: 'General Manager, bKash Limited', photo: 'photos/12.jpg' },

        { id: 'c13', position: 'treasurer', name: 'Md. Moniruzzaman', nameBn: 'মোঃ মনিরুজ্জামান', studentId: '000611', discipline: 'Fisheries & Marine Resource Technology', profession: 'Assistant General Manager, Agrani Bank PLC', photo: 'photos/13.jpg' },

        { id: 'c14', position: 'office-secretary', name: 'Md. Abdul Hai', nameBn: 'মোঃ আব্দুল হাই', studentId: '040830', discipline: 'Agrotechnology', profession: 'First Assistant Vice President, Islami Bank Bangladesh PLC', photo: 'photos/14.jpg' },
        { id: 'c15', position: 'asst-office-secretary', name: 'Md. Fahad Al Zobayer', nameBn: 'মোঃ ফাহাদ আল জোবায়ের', studentId: '150617', discipline: 'Fisheries & Marine Resource Technology', profession: 'Lecturer, FMRT Discipline, Khulna University', photo: 'photos/15.jpg' },

        { id: 'c16', position: 'pr-secretary', name: 'Abdul Alim Shaikh', nameBn: 'আব্দুল আলিম শেখ', studentId: '030528', discipline: 'Forestry & Wood Technology', profession: 'Managing Director, Advanced Climate and Development Solutions (ACLIDS)', photo: 'photos/16.jpg' },
        { id: 'c17', position: 'asst-pr-secretary', name: 'Talha Rahman', nameBn: 'তালহা রহমান', studentId: '081517', discipline: 'Economics', profession: 'District Coordinator, Sightsavers Bangladesh', photo: 'photos/17.jpg' },

        { id: 'c18', position: 'literature-secretary', name: 'Md. Nuruzzaman', nameBn: 'মোঃ নুরুজ্জামান', studentId: '001418', discipline: 'English', profession: 'Associate Professor, English Discipline, Khulna University', photo: 'photos/18.jpg' },
        { id: 'c19', position: 'asst-literature-secretary', name: 'Abdur Rahman (Aakash)', nameBn: '', studentId: '152044', discipline: 'Statistics', profession: 'Assistant Professor, Statistics Discipline, Khulna University', photo: 'photos/19.jpg' },

        { id: 'c20', position: 'sports-secretary', name: 'Rashedul Alam Sarker', nameBn: 'রাশেদুল আলম সরকার', studentId: '051026', discipline: 'Environmental Science', profession: 'Country Head – Bangladesh, SATO, LIXIL Corporation', photo: 'photos/20.jpg' },
        { id: 'c21', position: 'asst-sports-secretary', name: 'Md. Abu Rayhan Hossain', nameBn: 'মোঃ আবু রায়হান হোসেন', studentId: '121532', discipline: 'Economics', profession: 'Junior Executive Officer, Shahjalal Islami Bank PLC', photo: 'photos/21.jpg' },

        { id: 'c22', position: 'women-affairs-secretary', name: 'Sanjida Yeasmin Shefa', nameBn: 'সানজিদা ইয়াসমিন শেফা', studentId: '130601', discipline: 'Fisheries & Marine Resource Technology', profession: 'Program Assistant, IUCN Bangladesh', photo: 'photos/22.jpg' },

        { id: 'c23', position: 'student-affairs-secretary', name: 'Wasim Sabbir', nameBn: 'ওয়াসিম সাব্বির', studentId: '000621', discipline: 'Fisheries & Marine Resource Technology', profession: 'Professor, FMRT Discipline, Khulna University', photo: 'photos/23.jpg' },
        { id: 'c24', position: 'asst-student-affairs-secretary', name: 'Biswajit Ray', nameBn: 'বিশ্বজিৎ রায়', studentId: '051212', discipline: 'Mathematics', profession: 'Associate Manager, Eastern Bank PLC', photo: 'photos/24.jpg' },

        { id: 'c26', position: 'asst-it-secretary', name: 'Md Ajgor Khan', nameBn: 'মোঃ আজগর খান', studentId: '050728', discipline: 'Biotechnology & Genetic Engineering', profession: 'Operation Manager, ServicEngine Limited (SEBPO)', photo: 'photos/26.jpg' },

        { id: 'c27', position: 'social-welfare-secretary', name: 'Abu Jubayer', nameBn: 'আবু জুবায়ের', studentId: '071033', discipline: 'Environmental Science', profession: 'Managing Director, Sustainable Research and Consultancy Ltd', photo: 'photos/27.jpg' },

        { id: 'c29', position: 'executive-member', name: 'A.K.M. Humayan Kabir Dewan (Swopon)', nameBn: 'এ.কে.এম. হুমায়ুন কবীর দেওয়ান (স্বপন)', studentId: '041030', discipline: 'Environmental Science', profession: 'Manager (HSE), Ashuganj Power Station Company Ltd', photo: 'photos/29.jpg' },
        { id: 'c30', position: 'executive-member', name: 'Md. Saiful Alam Babu', nameBn: 'মোঃ সাইফুল আলম বাবু', studentId: '161063', discipline: 'Environmental Science', profession: 'West Zone Power Distribution Company Ltd (WZPDCL), Khulna', photo: 'photos/30.jpg' },
        { id: 'c31', position: 'executive-member', name: 'Md. Monirujjaman (Shakil)', nameBn: 'মো. মনিরুজ্জামান শাকিল', studentId: '010602', discipline: 'Fisheries & Marine Resource Technology', profession: 'Deputy General Manager (In-Charge), Sonali Bank PLC, Jashore', photo: 'photos/31.jpg' },
        { id: 'c32', position: 'executive-member', name: 'Arobind Mali', nameBn: 'অরবিন্দ মালি', studentId: '070715', discipline: 'Biotechnology & Genetic Engineering', profession: 'Assistant Revenue Officer, National Board of Revenue', photo: 'photos/32.jpg' },
        { id: 'c33', position: 'executive-member', name: 'Dr. Md. Abul Kashem (Sobuj)', nameBn: 'ড. মোঃ আবুল কাশেম (সবুজ)', studentId: '021025', discipline: 'Environmental Science', profession: 'CEO, SK Japan Co., Ltd., Japan', photo: 'photos/33.jpg' },
        { id: 'c34', position: 'executive-member', name: 'Sayed Md. Masum', nameBn: 'সৈয়দ মো: মাসুম', studentId: '030630', discipline: 'Fisheries & Marine Resource Technology', profession: 'Manager, International Rescue Committee (IRC)', photo: 'photos/34.jpg' },
        { id: 'c35', position: 'executive-member', name: 'Shahed', nameBn: '', studentId: '150334', discipline: '', profession: 'Senior Territory Manager, Marico Bangladesh Ltd', photo: 'photos/35.jpg' },
        { id: 'c36', position: 'executive-member', name: 'Rezwan Walid (Antu)', nameBn: 'রেজওয়ান ওয়ালিদ (অন্তু)', studentId: '030737', discipline: 'Biotechnology & Genetic Engineering', profession: 'First Assistant Vice President, United Commercial Bank PLC', photo: 'photos/36.jpg' },
        { id: 'c37', position: 'executive-member', name: 'Nazim Uddin (Shohel)', nameBn: '', studentId: '031117', discipline: 'Pharmacy', profession: 'Deputy Manager, Production, Incepta Pharmaceuticals Ltd', photo: 'photos/37.jpg' },
        { id: 'c38', position: 'executive-member', name: 'Mojahidul Islam (Mojahid)', nameBn: 'মোজাহিদুল ইসলাম', studentId: '121623', discipline: 'Sociology', profession: 'Assistant Teacher, Khulna University School', photo: 'photos/38.jpg' },
        { id: 'c39', position: 'executive-member', name: 'Md. Shijan Islam', nameBn: 'মো. সিজান ইসলাম', studentId: '140803', discipline: 'Agrotechnology', profession: 'Officer – Livelihood, German Red Cross, Cox’s Bazar', photo: 'photos/39.jpg' },
        { id: 'c40', position: 'executive-member', name: 'S. M. Mahfuzur Rahman', nameBn: 'এস এম মাহফুজুর রহমান', studentId: '110333', discipline: 'Business Administration', profession: 'Senior Territory Manager, Marico Bangladesh Limited', photo: 'photos/40.jpg' },
        { id: 'c41', position: 'executive-member', name: 'Nur E Kutubul Alam', nameBn: 'নূর ই কুতুবুল আলম', studentId: '160815', discipline: 'Agrotechnology', profession: 'Executive Officer, Modern Pharmaceuticals Ltd', photo: 'photos/41.jpg' },
        { id: 'c42', position: 'executive-member', name: 'Md. Mostafizur Rahman', nameBn: 'মোঃ মোস্তাফিজুর রহমান', studentId: '080810', discipline: 'Agrotechnology', profession: 'Senior Instructor, Agriculture Training Institute, Jhenaidah', photo: 'photos/42.jpg' },
        { id: 'c43', position: 'executive-member', name: 'Nazmus Sakib', nameBn: 'নাজমুস সাকিব', studentId: '190344', discipline: 'Business Administration', profession: 'Business Development Manager, Astra Communication', photo: 'photos/43.jpg' },
        { id: 'c44', position: 'executive-member', name: 'Reazul Alam Shawon', nameBn: 'রিয়াজুল আলম শাওন', studentId: '081537', discipline: 'Economics', profession: 'Sun Communications Ltd · Author of 10 books', photo: 'photos/44.jpg' },
        { id: 'c45', position: 'executive-member', name: 'Arif Raihan Apon', nameBn: 'আরিফ রাইহান আপন', studentId: '210711', discipline: 'Biotechnology & Genetic Engineering', profession: 'MS (ongoing), Biotechnology & Genetic Engineering, KU', photo: 'photos/45.jpg' },

        { id: 'c46', position: 'executive-member-teacher', name: 'Prof. Dr. Muhammad Abdur Rouf', nameBn: 'প্রফেসর ড. মুহাম্মদ আব্দুর রউফ', studentId: '', discipline: 'Fisheries & Marine Resource Technology', profession: 'Professor, FMRT Discipline, Khulna University', photo: 'photos/46.jpg' },
        { id: 'c47', position: 'executive-member-teacher', name: 'Falguni Akter', nameBn: 'ফাল্গুনী আক্তার', studentId: '081301', discipline: 'Soil, Water & Environment', profession: 'Associate Professor, Soil, Water & Environment Discipline, KU', photo: 'photos/47.jpg' },
        { id: 'c48', position: 'executive-member-teacher', name: 'Shakila Alam', nameBn: 'শাকিলা আলম', studentId: '111926', discipline: 'Bangla', profession: 'Associate Professor, Bangla Discipline, Khulna University', photo: 'photos/48.jpg' },
        { id: 'c50', position: 'executive-member-teacher', name: 'Md. Farhan Sadique', nameBn: '', studentId: '130238', discipline: 'Computer Science & Engineering', profession: 'Lecturer, CSE Discipline, Khulna University', photo: 'photos/50.jpg' },
    ],
};
