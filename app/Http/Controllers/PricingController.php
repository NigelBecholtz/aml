<?php

namespace App\Http\Controllers;

use App\Models\Page;
use App\Models\BlogPost;
use Inertia\Inertia;

class PricingController extends Controller
{
    public function index()
    {
        $page = Page::where('slug', 'pricing')
            ->where('is_active', true)
            ->with(['activeSections.contents'])
            ->first();

        if (!$page) {
            return Inertia::render('pricing', [
                'page' => null,
                'sections' => [],
            ]);
        }

        // Get published blog posts for blog sections
        $blogPosts = BlogPost::where('is_published', true)
            ->orderBy('order')
            ->orderBy('published_at', 'desc')
            ->get();

        return Inertia::render('pricing', [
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
