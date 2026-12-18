
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('favorites', function (Blueprint $table) {
            $table->foreignId('user_id')
                ->after('id')
                ->constrained()
                ->cascadeOnDelete();

            $table->string('type', 50)->default('discovery');
            $table->string('external_id')->nullable();
            $table->string('title');
            $table->text('description')->nullable();
            $table->text('image_url')->nullable();
            $table->text('source_url')->nullable();
            $table->json('metadata')->nullable();

            $table->index(['user_id', 'type']);
        });

        Schema::table('notes', function (Blueprint $table) {
            $table->foreignId('user_id')
                ->after('id')
                ->constrained()
                ->cascadeOnDelete();

            $table->string('title');
            $table->longText('content');
            $table->string('category')->nullable();

            $table->index(['user_id', 'category']);
        });
    }

    public function down(): void
    {
        Schema::table('favorites', function (Blueprint $table) {
            $table->dropIndex(['user_id', 'type']);
            $table->dropConstrainedForeignId('user_id');

            $table->dropColumn([
                'type',
                'external_id',
                'title',
                'description',
                'image_url',
                'source_url',
                'metadata',
            ]);
        });

        Schema::table('notes', function (Blueprint $table) {
            $table->dropIndex(['user_id', 'category']);
            $table->dropConstrainedForeignId('user_id');

            $table->dropColumn([
                'title',
                'content',
                'category',
            ]);
        });
    }
};
