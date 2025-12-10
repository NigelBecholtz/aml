<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Models\Section;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class SectionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $pageId = $request->query('page_id');
        
        if (!$pageId) {
            return redirect()->route('admin.pages.index');
        }

        $page = Page::findOrFail($pageId);
        $sections = Section::where('page_id', $pageId)
            ->orderBy('order')
            ->get();

        return Inertia::render('admin/sections/index', [
            'page' => $page,
            'sections' => $sections,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $pageId = $request->query('page_id');
        
        if (!$pageId) {
            return redirect()->route('admin.pages.index');
        }

        $page = Page::findOrFail($pageId);

        return Inertia::render('admin/sections/edit', [
            'page' => $page,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'page_id' => 'required|exists:pages,id',
            'title' => 'nullable|string|max:255',
            'slug' => 'nullable|string|max:255',
            'type' => 'required|string|in:hero,text,image,features,stats,cta,about,contact,partners,pricing,gallery,blog',
            'is_active' => 'boolean',
            'order' => 'integer|min:0',
            'content' => 'nullable|array',
        ]);

        if (empty($validated['slug'])) {
            $slug = $validated['title'] ?? $validated['type'];
            $validated['slug'] = Str::slug($slug) . '-' . time();
        }

        $section = Section::create([
            'page_id' => $validated['page_id'],
            'title' => $validated['title'] ?? null,
            'slug' => $validated['slug'],
            'type' => $validated['type'],
            'is_active' => $validated['is_active'] ?? true,
            'order' => $validated['order'] ?? 0,
        ]);

        // Store content if provided
        if (isset($validated['content']) && is_array($validated['content'])) {
            foreach ($validated['content'] as $key => $value) {
                $section->setContent($key, $value);
            }
        }

        return redirect()->route('admin.sections.index', ['page_id' => $section->page_id])
            ->with('success', 'Section created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $section = Section::with(['page', 'contents'])->findOrFail($id);

        return Inertia::render('admin/sections/show', [
            'section' => $section,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $section = Section::with(['page', 'contents'])->findOrFail($id);

        // Transform contents into a more usable format
        $content = [];
        foreach ($section->contents as $contentItem) {
            $decoded = json_decode($contentItem->value, true);
            $content[$contentItem->key] = $decoded ?? $contentItem->value;
        }

        return Inertia::render('admin/sections/edit', [
            'section' => $section,
            'page' => $section->page,
            'content' => $content,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $section = Section::findOrFail($id);

        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'slug' => 'required|string|max:255|unique:sections,slug,' . $id . ',id,page_id,' . $section->page_id,
            'type' => 'required|string|in:hero,text,image,features,stats,cta,about,contact,partners,pricing,gallery,blog',
            'is_active' => 'boolean',
            'order' => 'integer|min:0',
            'content' => 'nullable|array',
        ]);

        $section->update([
            'title' => $validated['title'] ?? null,
            'slug' => $validated['slug'],
            'type' => $validated['type'],
            'is_active' => $validated['is_active'] ?? true,
            'order' => $validated['order'] ?? $section->order,
        ]);

        // Update content if provided
        if (isset($validated['content']) && is_array($validated['content'])) {
            foreach ($validated['content'] as $key => $value) {
                $section->setContent($key, $value);
            }
        }

        return redirect()->route('admin.sections.index', ['page_id' => $section->page_id])
            ->with('success', 'Section updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $section = Section::findOrFail($id);
        $pageId = $section->page_id;
        $section->delete();

        return redirect()->route('admin.sections.index', ['page_id' => $pageId])
            ->with('success', 'Section deleted successfully.');
    }
}
