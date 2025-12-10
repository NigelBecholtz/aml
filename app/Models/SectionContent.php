<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SectionContent extends Model
{
    protected $fillable = [
        'section_id',
        'key',
        'value',
    ];

    protected function casts(): array
    {
        return [
            'section_id' => 'integer',
        ];
    }

    /**
     * Get the section that owns the content.
     */
    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class);
    }
}
