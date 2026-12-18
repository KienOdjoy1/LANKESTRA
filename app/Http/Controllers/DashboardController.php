<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $favoritesCount = $user->favorites()->count();
        $notesCount = $user->notes()->count();

        $discovery = $this->rememberWithFallback(
            'nasa_apod_latest_v5',
            'nasa_apod_dashboard_last_successful',
            6,
            function () {
                try {
                    $response = Http::connectTimeout(5)
                        ->timeout(15)
                        ->acceptJson()
                        ->get('https://science.nasa.gov/wp-json/wp/v2/apod-basic', [
                            'per_page' => 1,
                            'page' => 1,
                        ]);

                    if (!$response->successful()) {
                        Log::warning('NASA APOD dashboard returned an unsuccessful response.', [
                            'status' => $response->status(),
                        ]);

                        return null;
                    }

                    $payload = $response->json();
                    $item = is_array($payload) && array_is_list($payload)
                        ? ($payload[0] ?? [])
                        : $payload;

                    if (!is_array($item) || empty($item)) {
                        return null;
                    }

                    $title = $this->cleanText(
                        $item['title'] ?? 'Astronomy Picture of the Day'
                    );

                    $explanation = $this->decodeHtml(
                        $item['explanation']
                            ?? $item['content']['rendered']
                            ?? 'Explore an extraordinary feature from NASA and discover more about the universe.'
                    );

                    $imageUrl = $this->findImageUrl($item);

                    $articleUrl = $item['permalink']
                        ?? $item['link']
                        ?? null;

                    [$credit, $creditUrl] = $this->extractCredit(
                        $item['credit']
                            ?? $item['copyright']
                            ?? null
                    );

                    return [
                        'title' => $title,
                        'date' => $item['date'] ?? null,
                        'explanation' => $explanation,
                        'image_url' => $imageUrl,
                        'url' => $this->validUrl($articleUrl),
                        'hdurl' => $imageUrl,
                        'media_type' => $item['media_type'] ?? 'image',
                        'credit' => $credit,
                        'credit_url' => $creditUrl,
                        'alt' => $this->cleanText(
                            $item['alt']
                                ?? $title
                                ?? 'NASA Astronomy Picture of the Day'
                        ),
                    ];
                } catch (\Throwable $exception) {
                    Log::warning('NASA APOD request failed on dashboard.', [
                        'error' => $exception->getMessage(),
                    ]);

                    return null;
                }
            },
            [
                'title' => 'Discover the Wonders of Space',
                'date' => now()->toDateString(),
                'explanation' => 'NASA Astronomy Picture of the Day is temporarily unavailable. Please check again soon.',
                'image_url' => null,
                'url' => null,
                'hdurl' => null,
                'media_type' => 'image',
                'credit' => null,
                'credit_url' => null,
                'alt' => 'NASA Astronomy Picture of the Day',
            ]
        );

        return Inertia::render('dashboard', [
            'favoritesCount' => $favoritesCount,
            'notesCount' => $notesCount,
            'discovery' => $discovery,
        ]);
    }

    private function rememberWithFallback(
        string $cacheKey,
        string $fallbackKey,
        int $hours,
        callable $fetch,
        array $default
    ): array {
        $cached = Cache::get($cacheKey);

        if (is_array($cached) && !empty($cached)) {
            return $cached;
        }

        $fresh = $fetch();

        if (is_array($fresh) && !empty($fresh)) {
            Cache::put($cacheKey, $fresh, now()->addHours($hours));
            Cache::put($fallbackKey, $fresh, now()->addDays(30));

            return $fresh;
        }

        $fallback = Cache::get($fallbackKey);

        if (is_array($fallback) && !empty($fallback)) {
            return $fallback;
        }

        return $default;
    }

    /**
     * Decode HTML entities and remove escaped angle brackets.
     */
    private function decodeHtml(?string $value): string
    {
        if (!$value) {
            return '';
        }

        $value = str_replace(['\\<', '\\>'], ['<', '>'], $value);

        for ($i = 0; $i < 3; $i++) {
            $decoded = html_entity_decode(
                $value,
                ENT_QUOTES | ENT_HTML5,
                'UTF-8'
            );

            if ($decoded === $value) {
                break;
            }

            $value = $decoded;
        }

        return $value;
    }

    /**
     * Convert a title or plain-text field into readable text.
     */
    private function cleanText(?string $value): string
    {
        if (!$value) {
            return '';
        }

        return trim(strip_tags($this->decodeHtml($value)));
    }

    /**
     * Validate an HTTP or HTTPS URL.
     */
    private function validUrl(mixed $url): ?string
    {
        if (!is_string($url) || !filter_var($url, FILTER_VALIDATE_URL)) {
            return null;
        }

        $scheme = parse_url($url, PHP_URL_SCHEME);

        return in_array($scheme, ['http', 'https'], true)
            ? $url
            : null;
    }

    /**
     * Find an actual image URL without using an article permalink.
     */
    private function findImageUrl(array $item): ?string
    {
        $possibleKeys = [
            'hdurl',
            'image_url',
            'image',
            'src',
            'source_url',
            'thumbnail_url',
        ];

        foreach ($possibleKeys as $key) {
            $value = $item[$key] ?? null;

            if (is_string($value) && $this->isImageUrl($value)) {
                return $value;
            }

            if (is_array($value)) {
                $nested = $this->findImageUrl($value);

                if ($nested) {
                    return $nested;
                }
            }
        }

        foreach ($item as $value) {
            if (is_array($value)) {
                $nested = $this->findImageUrl($value);

                if ($nested) {
                    return $nested;
                }
            }
        }

        $genericUrl = $item['url'] ?? null;

        if (is_string($genericUrl) && $this->isImageUrl($genericUrl)) {
            return $genericUrl;
        }

        return null;
    }

    private function isImageUrl(string $url): bool
    {
        $validUrl = $this->validUrl($url);

        if (!$validUrl) {
            return false;
        }

        $path = strtolower(parse_url($validUrl, PHP_URL_PATH) ?? '');

        return preg_match('/\.(jpg|jpeg|png|webp|gif|avif)$/i', $path) === 1;
    }

    /**
     * Extract a readable credit and its original link.
     */
    private function extractCredit(mixed $credit): array
    {
        if (!is_string($credit) || trim($credit) === '') {
            return [null, null];
        }

        $credit = $this->decodeHtml($credit);
        $creditUrl = null;

        if (preg_match('/<a\b[^>]*href\s*=\s*["\']([^"\']+)["\'][^>]*>(.*?)<\/a>/is', $credit, $matches)) {
            $creditUrl = $this->validUrl(
                html_entity_decode($matches[1], ENT_QUOTES | ENT_HTML5, 'UTF-8')
            );

            $credit = $matches[2];
        }

        $credit = $this->cleanText($credit);

        return [
            $credit !== '' ? $credit : null,
            $creditUrl,
        ];
    }
}
