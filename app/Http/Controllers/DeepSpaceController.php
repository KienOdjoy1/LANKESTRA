<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class DeepSpaceController extends Controller
{
    public function index()
    {
        $categories = [
            [
                'id' => 'nebulae',
                'name' => 'Nebulae',
                'eyebrow' => 'COSMIC CLOUDS',
                'description' => 'Explore enormous clouds of gas and dust where stars are born, evolve, and sometimes leave behind spectacular remnants.',
                'query' => 'nebula',
            ],
            [
                'id' => 'galaxies',
                'name' => 'Galaxies',
                'eyebrow' => 'ISLANDS OF STARS',
                'description' => 'Discover vast collections of stars, planets, gas, dust, and dark matter spread across the universe.',
                'query' => 'galaxy',
            ],
            [
                'id' => 'black-holes',
                'name' => 'Black Holes',
                'eyebrow' => 'EXTREME GRAVITY',
                'description' => 'Explore some of the most extreme objects in the cosmos, where gravity is so powerful that even light cannot escape.',
                'query' => 'black hole',
            ],
            [
                'id' => 'supernovae',
                'name' => 'Supernovae',
                'eyebrow' => 'STELLAR EXPLOSIONS',
                'description' => 'Witness the powerful explosions that mark the deaths of certain stars and scatter elements throughout space.',
                'query' => 'supernova',
            ],
            [
                'id' => 'star-clusters',
                'name' => 'Star Clusters',
                'eyebrow' => 'STELLAR COMMUNITIES',
                'description' => 'Explore groups of stars held together by gravity, from young open clusters to ancient globular clusters.',
                'query' => 'star cluster',
            ],
            [
                'id' => 'cosmic-phenomena',
                'name' => 'Cosmic Phenomena',
                'eyebrow' => 'BEYOND THE ORDINARY',
                'description' => 'Discover extraordinary events and structures across deep space, from gravitational waves to distant cosmic structures.',
                'query' => 'deep space astronomy',
            ],
        ];

        $spaceCategories = [];

        foreach ($categories as $category) {
            $cacheKey = 'deep_space_nasa_' . $category['id'] . '_v2';
            $fallbackKey = 'deep_space_nasa_' . $category['id'] . '_last_successful';

            $images = Cache::get($cacheKey);

            if (!is_array($images) || empty($images)) {
                $images = [];

                try {
                    $response = Http::connectTimeout(4)
                        ->timeout(12)
                        ->acceptJson()
                        ->get('https://images-api.nasa.gov/search', [
                            'q' => $category['query'],
                            'media_type' => 'image',
                            'page_size' => 12,
                        ]);

                    if ($response->successful()) {
                        $fetchedImages = collect(
                            data_get($response->json(), 'collection.items', [])
                        )
                            ->map(function ($item) {
                                $metadata = data_get($item, 'data.0', []);

                                $imageLink = collect($item['links'] ?? [])
                                    ->firstWhere('render', 'image');

                                $preview = is_array($imageLink)
                                    ? ($imageLink['href'] ?? null)
                                    : null;

                                $nasaId = $metadata['nasa_id'] ?? null;

                                if (!$preview || !$nasaId) {
                                    return null;
                                }

                                return [
                                    'nasa_id' => $nasaId,
                                    'title' => $metadata['title'] ?? 'Untitled NASA image',
                                    'description' => $metadata['description']
                                        ?? 'No description is available for this NASA image.',
                                    'date_created' => $metadata['date_created'] ?? null,
                                    'image_url' => $preview,
                                    'nasa_url' => 'https://images.nasa.gov/details/' . rawurlencode($nasaId),
                                    'center' => $metadata['center'] ?? 'NASA',
                                    'photographer' => $metadata['photographer'] ?? null,
                                ];
                            })
                            ->filter()
                            ->unique('nasa_id')
                            ->values()
                            ->all();

                        if (!empty($fetchedImages)) {
                            $images = $fetchedImages;

                            Cache::put(
                                $cacheKey,
                                $images,
                                now()->addHours(6)
                            );

                            Cache::put(
                                $fallbackKey,
                                $images,
                                now()->addDays(30)
                            );
                        } else {
                            Log::warning('NASA Deep Space returned no usable images.', [
                                'category' => $category['id'],
                            ]);
                        }
                    } else {
                        Log::warning('NASA Deep Space search returned an unsuccessful response.', [
                            'category' => $category['id'],
                            'status' => $response->status(),
                        ]);
                    }
                } catch (\Throwable $exception) {
                    Log::warning('NASA Deep Space request failed.', [
                        'category' => $category['id'],
                        'error' => $exception->getMessage(),
                    ]);
                }

                if (empty($images)) {
                    $fallbackImages = Cache::get($fallbackKey, []);

                    $images = is_array($fallbackImages)
                        ? $fallbackImages
                        : [];
                }
            }

            // Save NASA images locally for offline viewing.
            $images = array_map(
                fn ($image) => $this->useLocalImage($image, $category['id']),
                $images
            );

            // Update both metadata caches with local image paths.
            if (!empty($images)) {
                Cache::put($cacheKey, $images, now()->addHours(6));
                Cache::put($fallbackKey, $images, now()->addDays(30));
            }

            $spaceCategories[] = [
                'id' => $category['id'],
                'name' => $category['name'],
                'eyebrow' => $category['eyebrow'],
                'description' => $category['description'],
                'images' => $images,
            ];
        }

        return Inertia::render('deep-space', [
            'categories' => $spaceCategories,
        ]);
    }

    private function useLocalImage(array $image, string $categoryId): array
    {
        $nasaId = $image['nasa_id'] ?? null;
        $imageUrl = $image['image_url'] ?? null;

        if (!$nasaId || !$imageUrl) {
            return $image;
        }

        $safeId = preg_replace('/[^A-Za-z0-9._-]/', '_', $nasaId);

        $directory = 'deep-space/' . $categoryId;
        $disk = Storage::disk('public');

        // Reuse the local image if it already exists.
        $existingFiles = [
            $directory . '/' . $safeId . '.jpg',
            $directory . '/' . $safeId . '.png',
            $directory . '/' . $safeId . '.webp',
            $directory . '/' . $safeId . '.gif',
        ];

        foreach ($existingFiles as $path) {
            if ($disk->exists($path)) {
                $image['image_url'] = $disk->url($path);

                return $image;
            }
        }

        // Avoid repeatedly attempting downloads while offline.
        if (Cache::get('deep_space_image_download_unavailable')) {
            return $image;
        }

        try {
            $parsedUrl = parse_url($imageUrl);

            if (
                ($parsedUrl['scheme'] ?? '') !== 'https' ||
                ($parsedUrl['host'] ?? '') !== 'images-assets.nasa.gov'
            ) {
                return $image;
            }

            $response = Http::connectTimeout(2)
                ->timeout(6)
                ->withHeaders([
                    'Accept' => 'image/avif,image/webp,image/png,image/jpeg,*/*',
                ])
                ->get($imageUrl);

            if (!$response->successful()) {
                return $image;
            }

            $contentType = strtolower(
                trim(explode(';', $response->header('Content-Type', ''))[0])
            );

            $extensions = [
                'image/jpeg' => 'jpg',
                'image/png' => 'png',
                'image/webp' => 'webp',
                'image/gif' => 'gif',
            ];

            if (!isset($extensions[$contentType])) {
                return $image;
            }

            $contents = $response->body();

            if (empty($contents)) {
                return $image;
            }

            $path = $directory . '/' . $safeId . '.' . $extensions[$contentType];

            $disk->put($path, $contents);

            if ($disk->exists($path)) {
                $image['image_url'] = $disk->url($path);
            }
        } catch (\Throwable $exception) {
            Cache::put(
                'deep_space_image_download_unavailable',
                true,
                now()->addMinutes(5)
            );

            Log::warning('NASA Deep Space local image download failed.', [
                'nasa_id' => $nasaId,
                'error' => $exception->getMessage(),
            ]);
        }

        return $image;
    }
}