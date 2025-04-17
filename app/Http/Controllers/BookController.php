<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookController extends Controller
{
    public function create(Request $request)
    {
        // Return the Inertia view for the create page, passing along any flash messages
        return Inertia::render('Book/Create', [
            'success' => session('success'),
        ]);
    }

    public function store(Request $request)
    {
        // Validate the incoming data
        $validated = $request->validate([
            'title' => 'required|string|min:1|max:20',
            'author' => 'required|string|min:1|max:40',
            'price' => 'required|numeric|min:0|max:1000',
        ]);

        // Create a new book
        Book::create($validated);

        // Redirect back with a success flash message
        return redirect()->route('books.create')->with('success', 'Book created successfully');
    }

    public function ascending()
    {
        // Retrieve all books in ascending order by price
        $books = Book::orderBy('price', 'asc')->get();
        return Inertia::render('Book/Ascending', [
            'books' => $books,
        ]);
    }

    public function descending()
    {
        // Retrieve all books in descending order by price
        $books = Book::orderBy('price', 'desc')->get();
        return Inertia::render('Book/Descending', [
            'books' => $books,
        ]);
    }
}
