<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class DiscoveryController extends Controller
{
    public function index()
    {
        $apiKey = config('services.nasa.key', 'DEMO_KEY');

        $discovery = $this->rememberWithFallback(
            'nasa_apod_latest_v3',
            'nasa_apod_discoveries_last_successful',
            6,
            function () use ($apiKey) {
                try {
                    $response = Http::connectTimeout(3)
                        ->timeout(8)
                        ->get('https://science.nasa.gov/wp-json/wp/v2/apod-basic', [
                            'api_key' => $apiKey,
                            'per_page' => 1,
                        ]);

                    if (!$response->successful()) {
                        Log::warning('NASA APOD request returned an unsuccessful response.', [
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

                    return [
                        'title' => $item['title'] ?? 'Astronomy Picture of the Day',
                        'date' => $item['date'] ?? null,
                        'explanation' => $item['explanation'] ?? null,
                        'url' => $item['url'] ?? $item['permalink'] ?? null,
                        'hdurl' => $item['hdurl'] ?? null,
                        'media_type' => $item['media_type'] ?? 'image',
                        'credit' => $item['credit'] ?? $item['copyright'] ?? null,
                    ];
                } catch (\Throwable $exception) {
                    Log::warning('NASA APOD request failed.', [
                        'error' => $exception->getMessage(),
                    ]);

                    return null;
                }
            },
            [
                'title' => 'Discover the Wonders of Space',
                'date' => now()->toDateString(),
                'explanation' => 'NASA Astronomy Picture of the Day is temporarily unavailable. Please check again soon.',
                'url' => null,
                'hdurl' => null,
                'media_type' => 'image',
                'credit' => null,
            ]
        );

        $asteroids = $this->rememberWithFallback(
            'nasa_neows_next_7_days_v2',
            'nasa_neows_last_successful',
            3,
            function () use ($apiKey) {
                try {
                    $startDate = now()->toDateString();
                    $endDate = now()->addDays(6)->toDateString();

                    $response = Http::connectTimeout(3)
                        ->timeout(8)
                        ->get('https://api.nasa.gov/neo/rest/v1/feed', [
                            'start_date' => $startDate,
                            'end_date' => $endDate,
                            'api_key' => $apiKey,
                        ]);

                    if (!$response->successful()) {
                        Log::warning('NASA NeoWs returned an unsuccessful response.', [
                            'status' => $response->status(),
                        ]);

                        return null;
                    }

                    $objects = collect($response->json('near_earth_objects', []))
                        ->flatMap(fn ($dailyObjects) => $dailyObjects)
                        ->sortBy(fn ($asteroid) => data_get(
                            $asteroid,
                            'close_approach_data.0.close_approach_date',
                            '9999-99-99'
                        ))
                        ->take(8)
                        ->map(fn ($asteroid) => [
                            'id' => $asteroid['id'] ?? null,
                            'name' => $asteroid['name'] ?? 'Unknown asteroid',
                            'absolute_magnitude' => $asteroid['absolute_magnitude_h'] ?? null,
                            'diameter_min_km' => data_get($asteroid, 'estimated_diameter.kilometers.estimated_diameter_min'),
                            'diameter_max_km' => data_get($asteroid, 'estimated_diameter.kilometers.estimated_diameter_max'),
                            'is_potentially_hazardous' => $asteroid['is_potentially_hazardous_asteroid'] ?? false,
                            'approach_date' => data_get($asteroid, 'close_approach_data.0.close_approach_date'),
                            'velocity_kph' => data_get($asteroid, 'close_approach_data.0.relative_velocity.kilometers_per_hour'),
                            'miss_distance_km' => data_get($asteroid, 'close_approach_data.0.miss_distance.kilometers'),
                        ])
                        ->values()
                        ->all();

                    return !empty($objects) ? $objects : null;
                } catch (\Throwable $exception) {
                    Log::warning('NASA NeoWs request failed.', [
                        'error' => $exception->getMessage(),
                    ]);

                    return null;
                }
            },
            []
        );

        $earthImages = $this->rememberWithFallback(
            'nasa_epic_natural_latest_v2',
            'nasa_epic_last_successful',
            3,
            function () {
                try {
                    $response = Http::connectTimeout(3)
                        ->timeout(8)
                        ->get('https://epic.gsfc.nasa.gov/api/natural');

                    if (!$response->successful()) {
                        Log::warning('NASA EPIC returned an unsuccessful response.', [
                            'status' => $response->status(),
                        ]);

                        return null;
                    }

                    $images = collect($response->json())
                        ->take(8)
                        ->map(function ($image) {
                            $date = $image['date'] ?? null;
                            $imageName = $image['image'] ?? null;

                            if (!$date || !$imageName) {
                                return null;
                            }

                            $dateParts = explode('-', substr($date, 0, 10));

                            if (count($dateParts) !== 3) {
                                return null;
                            }

                            [$year, $month, $day] = $dateParts;

                            return [
                                'identifier' => $image['identifier'] ?? $imageName,
                                'caption' => $image['caption'] ?? 'Earth from NASA EPIC',
                                'date' => $date,
                                'image_url' => "https://epic.gsfc.nasa.gov/archive/natural/{$year}/{$month}/{$day}/png/{$imageName}.png",
                            ];
                        })
                        ->filter()
                        ->values()
                        ->all();

                    return !empty($images) ? $images : null;
                } catch (\Throwable $exception) {
                    Log::warning('NASA EPIC request failed.', [
                        'error' => $exception->getMessage(),
                    ]);

                    return null;
                }
            },
            []
        );

        $exoplanets = $this->rememberWithFallback(
            'nasa_exoplanets_recent_v2',
            'nasa_exoplanets_last_successful',
            12,
            function () {
                try {
                    $query = 'select pl_name,hostname,discoverymethod,disc_year,pl_rade,pl_bmasse,pl_orbper from pscomppars order by disc_year desc';

                    $response = Http::connectTimeout(3)
                        ->timeout(10)
                        ->get('https://exoplanetarchive.ipac.caltech.edu/TAP/sync', [
                            'query' => $query,
                            'format' => 'json',
                        ]);

                    if (!$response->successful()) {
                        Log::warning('NASA Exoplanet Archive returned an unsuccessful response.', [
                            'status' => $response->status(),
                        ]);

                        return null;
                    }

                    $planets = collect($response->json())
                        ->take(10)
                        ->map(fn ($planet) => [
                            'name' => $planet['pl_name'] ?? 'Unknown planet',
                            'host_star' => $planet['hostname'] ?? null,
                            'discovery_method' => $planet['discoverymethod'] ?? null,
                            'discovery_year' => $planet['disc_year'] ?? null,
                            'radius_earth' => $planet['pl_rade'] ?? null,
                            'mass_earth' => $planet['pl_bmasse'] ?? null,
                            'orbital_period_days' => $planet['pl_orbper'] ?? null,
                        ])
                        ->values()
                        ->all();

                    return !empty($planets) ? $planets : null;
                } catch (\Throwable $exception) {
                    Log::warning('NASA Exoplanet Archive request failed.', [
                        'error' => $exception->getMessage(),
                    ]);

                    return null;
                }
            },
            []
        );

        $nasaImages = $this->rememberWithFallback(
            'nasa_image_library_space_v2',
            'nasa_image_library_last_successful',
            6,
            function () {
                try {
                    $response = Http::connectTimeout(3)
                        ->timeout(10)
                        ->get('https://images-api.nasa.gov/search', [
                            'q' => 'nebula galaxy space telescope',
                            'media_type' => 'image',
                            'page_size' => 8,
                        ]);

                    if (!$response->successful()) {
                        Log::warning('NASA Image Library returned an unsuccessful response.', [
                            'status' => $response->status(),
                        ]);

                        return null;
                    }

                    $images = collect(data_get($response->json(), 'collection.items', []))
                        ->take(8)
                        ->map(function ($item) {
                            $metadata = data_get($item, 'data.0', []);
                            $preview = collect($item['links'] ?? [])
                                ->firstWhere('render', 'image')['href'] ?? null;

                            return [
                                'nasa_id' => $metadata['nasa_id'] ?? null,
                                'title' => $metadata['title'] ?? 'NASA space image',
                                'description' => $metadata['description'] ?? null,
                                'date_created' => $metadata['date_created'] ?? null,
                                'image_url' => $preview,
                            ];
                        })
                        ->filter(fn ($item) => !empty($item['image_url']))
                        ->values()
                        ->all();

                    return !empty($images) ? $images : null;
                } catch (\Throwable $exception) {
                    Log::warning('NASA Image Library request failed.', [
                        'error' => $exception->getMessage(),
                    ]);

                    return null;
                }
            },
            []
        );

        // Use locally cached NASA images when available.
        $nasaImages = array_map(
            fn ($image) => $this->useLocalNasaImage($image),
            $nasaImages
        );

        return Inertia::render('discoveries', [
            'discovery' => $discovery,
            'asteroids' => $asteroids,
            'earthImages' => $earthImages,
            'exoplanets' => $exoplanets,
            'nasaImages' => $nasaImages,
        ]);
    }

    private function useLocalNasaImage(array $image): array
    {
        $nasaId = $image['nasa_id'] ?? null;
        $imageUrl = $image['image_url'] ?? null;

        if (!$nasaId || !$imageUrl) {
            return $image;
        }

        $safeId = preg_replace('/[^A-Za-z0-9_-]/', '', $nasaId);

        if (!$safeId) {
            return $image;
        }

        $disk = Storage::disk('public');
        $directory = 'discoveries/nasa-image-library';

        // Reuse an existing local image without needing internet.
        foreach (['jpg', 'jpeg', 'png', 'webp', 'gif'] as $extension) {
            $existingPath = "{$directory}/{$safeId}.{$extension}";

            if ($disk->exists($existingPath)) {
                $image['image_url'] = $disk->url($existingPath);

                return $image;
            }
        }

        // Only download images from NASA's official image asset host.
        $host = parse_url($imageUrl, PHP_URL_HOST);

        if (
            parse_url($imageUrl, PHP_URL_SCHEME) !== 'https'
            || $host !== 'images-assets.nasa.gov'
        ) {
            return $image;
        }

        try {
            $response = Http::connectTimeout(3)
                ->timeout(8)
                ->get($imageUrl);

            if (!$response->successful() || empty($response->body())) {
                Log::warning('NASA Discoveries image download failed.', [
                    'nasa_id' => $safeId,
                    'status' => $response->status(),
                ]);

                return $image;
            }

            $contentType = strtolower(
                trim(explode(';', $response->header('Content-Type', ''))[0])
            );

            $extension = match ($contentType) {
                'image/jpeg', 'image/jpg' => 'jpg',
                'image/png' => 'png',
                'image/webp' => 'webp',
                'image/gif' => 'gif',
                default => null,
            };

            // Use the URL extension if the server does not provide a recognized MIME type.
            if (!$extension) {
                $urlPath = parse_url($imageUrl, PHP_URL_PATH) ?? '';
                $urlExtension = strtolower(pathinfo($urlPath, PATHINFO_EXTENSION));

                $extension = in_array($urlExtension, ['jpg', 'jpeg', 'png', 'webp', 'gif'], true)
                    ? $urlExtension
                    : null;
            }

            if (!$extension) {
                Log::warning('NASA Discoveries image has an unsupported image type.', [
                    'nasa_id' => $safeId,
                    'content_type' => $contentType,
                ]);

                return $image;
            }

            $path = "{$directory}/{$safeId}.{$extension}";

            $disk->put($path, $response->body());

            $image['image_url'] = $disk->url($path);
        } catch (\Throwable $exception) {
            Log::warning('NASA Discoveries local image caching failed.', [
                'nasa_id' => $safeId,
                'error' => $exception->getMessage(),
            ]);
        }

        return $image;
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
}
