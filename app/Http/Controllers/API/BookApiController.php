<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookResource;
use App\Models\Book;
use Illuminate\Http\Request;

class BookApiController extends Controller
{
    /**
     * index
     *
     * @return BookResource
     */
    public function index(): BookResource
    {
        // Ambil semua data buku dari database
        $books = Book::all();

        // Return response JSON dalam struktur BookResource
        return new BookResource($books, true, 'List Data Books');
    }
}
