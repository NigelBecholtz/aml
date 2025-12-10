<?php

namespace App\Http\Controllers;

use App\Models\Page;
use App\Models\BlogPost;
use Inertia\Inertia;

class PlatformController extends Controller
{
    public function index()
    {
        $page = Page::where('slug', 'platform')
            ->where('is_active', true)
            ->with(['activeSections.contents'])
            ->first();

        if (!$page) {
            return Inertia::render('platform', [
                'page' => null,
                'sections' => [],
            ]);
        }

        // Get published blog posts for blog sections
        $blogPosts = BlogPost::where('is_published', true)
            ->orderBy('order')
            ->orderBy('published_at', 'desc')
            ->get();

        return Inertia::render('platform', [
            'page' => $page,
            'sections' => $page->activeSections->map(function ($section) {
                $content = [];
                foreach ($section->contents as $contentItem) {
                    $decoded = json_decode($contentItem->value, true);
                    $content[$contentItem->key] = $decoded ?? $contentItem->value;
                }
                
                return [
                    'id' => $section->id,
                    'slug' => $section->slug,
                    'title' => $section->title,
                    'type' => $section->type,
                    'content' => $content,
                ];
            }),
            'blogPosts' => $blogPosts,
        ]);
    }
}
