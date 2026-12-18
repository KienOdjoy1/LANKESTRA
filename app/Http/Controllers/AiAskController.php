<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AiAskController extends Controller
{
    public function chat(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'message' => ['required', 'string', 'max:4000'],
            'history' => ['sometimes', 'array', 'max:12'],
            'history.*.role' => ['required', 'in:user,model'],
            'history.*.text' => ['required', 'string', 'max:4000'],
        ]);

        $apiKey = config('gemini.api_key');
        $model = config('gemini.model');

        if (!$apiKey || !$model) {
            return response()->json([
                'message' => 'Gemini configuration is incomplete.',
            ], 500);
        }

        $contents = [];

        foreach ($validated['history'] ?? [] as $item) {
            $contents[] = [
                'role' => $item['role'],
                'parts' => [
                    ['text' => $item['text']],
                ],
            ];
        }

        $contents[] = [
            'role' => 'user',
            'parts' => [
                ['text' => $validated['message']],
            ],
        ];

        try {
            $response = Http::withHeaders([
                'x-goog-api-key' => $apiKey,
            ])
                ->acceptJson()
                ->timeout(60)
                ->post(
                    "https://generativelanguage.googleapis.com/v1beta/models/{$model}:generateContent",
                    [
                        'systemInstruction' => [
                            'parts' => [[
                                'text' => 'You are LANKESTRA AI Ask, a friendly and knowledgeable astronomy assistant. Explain the Solar System, planets, moons, stars, galaxies, nebulae, black holes, space exploration, and astronomy. Give accurate, educational, easy-to-understand answers. Be honest when information is uncertain or when you do not have live data. Never pretend that a simulated solar system is real-time NASA telemetry. Respond in the language used by the user, including Filipino or English. Use clear paragraphs and helpful examples.',
                            ]],
                        ],
                        'contents' => $contents,
                        'generationConfig' => [
                            'temperature' => 0.7,
                            'maxOutputTokens' => 1200,
                        ],
                    ]
                );

            if (!$response->successful()) {
                Log::error('Gemini API request failed.', [
                    'status' => $response->status(),
                    'response' => $response->json(),
                ]);

                return response()->json([
                    'message' => 'The AI assistant is temporarily unavailable. Please try again.',
                ], 502);
            }

            $answer = $response->json('candidates.0.content.parts.0.text');

            if (!is_string($answer) || trim($answer) === '') {
                return response()->json([
                    'message' => 'The AI could not generate a response. Please try another question.',
                ], 502);
            }

            return response()->json([
                'answer' => $answer,
            ]);

        } catch (\Throwable $exception) {
            Log::error('LANKESTRA AI Ask error.', [
                'error' => $exception->getMessage(),
            ]);

            return response()->json([
                'message' => 'Unable to connect to the AI assistant. Please try again later.',
            ], 500);
        }
    }
}