<?php

test('home page shows the ballot without logging in', function () {
    $response = $this->get(route('home'));

    $response->assertOk();
    expect($response->baseResponse->getFile()->getContent())->toContain('My Ballot');
});

test('ballot assets are served with the correct content type', function (string $url, string $contentType) {
    $this->get($url)
        ->assertOk()
        ->assertHeader('Content-Type', $contentType);
})->with([
    'stylesheet' => ['/assets/style.css', 'text/css; charset=UTF-8'],
    'script' => ['/assets/app.js', 'text/javascript; charset=UTF-8'],
    'candidate data' => ['/data/candidates.js', 'text/javascript; charset=UTF-8'],
    'photo' => ['/photos/01.jpg', 'image/jpeg'],
]);

test('ballot asset route does not expose other files', function (string $url) {
    $this->get($url)->assertNotFound();
})->with([
    'missing file' => ['/photos/missing.jpg'],
    'unsupported extension' => ['/data/notes.txt'],
    'path traversal' => ['/assets/..%2F..%2F.env'],
    'other folder' => ['/config/app.php'],
]);
