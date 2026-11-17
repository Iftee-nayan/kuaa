<?php

namespace App\Http\Controllers;

use Symfony\Component\HttpFoundation\BinaryFileResponse;

/**
 * Serves the static "My Ballot" site from the /docs folder, which is also
 * what GitHub Pages publishes, so both stay identical.
 */
class BallotController extends Controller
{
    /**
     * @var array<string, string>
     */
    private const array CONTENT_TYPES = [
        'css' => 'text/css; charset=UTF-8',
        'js' => 'text/javascript; charset=UTF-8',
        'jpg' => 'image/jpeg',
        'png' => 'image/png',
        'svg' => 'image/svg+xml',
        'webp' => 'image/webp',
    ];

    public function index(): BinaryFileResponse
    {
        return response()->file(base_path('docs/index.html'), [
            'Content-Type' => 'text/html; charset=UTF-8',
        ]);
    }

    public function asset(string $folder, string $file): BinaryFileResponse
    {
        $path = base_path("docs/{$folder}/{$file}");
        $extension = strtolower(pathinfo($file, PATHINFO_EXTENSION));

        abort_unless(is_file($path) && isset(self::CONTENT_TYPES[$extension]), 404);

        return response()->file($path, [
            'Content-Type' => self::CONTENT_TYPES[$extension],
            'Cache-Control' => 'public, max-age=3600',
        ]);
    }
}
