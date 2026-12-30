<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('guides', function (Blueprint $table) {
            $table->id();
            $table->string('title', 255);
            $table->string('slug', 200)->unique();
            $table->string('category', 80)->default('সাধারণ');
            $table->text('excerpt')->nullable();
            $table->string('cover_image', 500)->nullable();
            $table->string('cover_alt', 255)->nullable();
            $table->string('cover_caption', 255)->nullable();
            $table->longText('blocks_json')->nullable();
            $table->longText('faq_json')->nullable();
            $table->string('seo_title', 255)->nullable();
            $table->text('seo_description')->nullable();
            $table->string('focus_keyword', 150)->nullable();
            $table->string('og_title', 255)->nullable();
            $table->text('og_description')->nullable();
            $table->string('og_image', 500)->nullable();
            $table->string('canonical_url', 500)->nullable();
            $table->string('status', 20)->default('draft'); // draft | published
            $table->boolean('is_featured')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('guides');
    }
};
