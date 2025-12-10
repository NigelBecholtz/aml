<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Section extends Model
{
    protected $fillable = [
        'page_id',
        'slug',
        'title',
        'order',
        'type',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'page_id' => 'integer',
            'order' => 'integer',
            'is_active' => 'boolean',
        ];
    }

    /**
     * Get the page that owns the section.
     */
    public function page(): BelongsTo
    {
        return $this->belongsTo(Page::class);
    }

    /**
     * Get the contents for the section.
     */
    public function contents(): HasMany
    {
        return $this->hasMany(SectionContent::class);
    }

    /**
     * Get content value by key
     */
    public function getContent(string $key, mixed $default = null): mixed
    {
        $content = $this->contents()->where('key', $key)->first();
        
        if (!$content || !$content->value) {
            return $default;
        }

        $decoded = json_decode($content->value, true);
        return $decoded ?? $content->value;
    }

    /**
     * Set content value by key
     */
    public function setContent(string $key, mixed $value): void
    {
        $jsonValue = is_array($value) || is_object($value) ? json_encode($value) : $value;
        
        $this->contents()->updateOrCreate(
            ['key' => $key],
            ['value' => $jsonValue]
        );
    }
}
