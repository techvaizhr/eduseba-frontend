<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Guide extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'category',
        'excerpt',
        'cover_image',
        'cover_alt',
        'cover_caption',
        'blocks_json',
        'faq_json',
        'seo_title',
        'seo_description',
        'focus_keyword',
        'og_title',
        'og_description',
        'og_image',
        'canonical_url',
        'status',
        'is_featured',
        'published_at',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'published_at' => 'datetime',
    ];
}
