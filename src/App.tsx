import React, { useMemo, useState } from 'react';
import { Button } from '@mui/material';
import type { Book } from './features/books/types';
import BookForm from './features/books/BookForm';
import BookList from './features/books/BookList';
import BookSearchSortFilter from './features/books/BookSearchSortFilter';

const initialData: Book[] = [
  { id: '1', name: 'aduangseng', year: 1660, category: 'Science' },
  { id: '2', name: 'hẹ hẹ hẹ', year: 1725, category: 'Joke' },
  { id: '3', name: 'hay', year: 1965, category: 'JumpScare' },
];

function App() {
  const [books, setBooks] = useState<Book[]>(initialData);
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<Partial<Book> | undefined>(undefined);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'year'>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const categorys = useMemo(() => {
    const g = Array.from(new Set(books.map((s) => s.category))).sort();
    return g;
  }, [books]);

  const handleAddClick = () => {
    setEditing(undefined);
    setOpenForm(true);
  };

  const handleSubmit = (data: {
    id?: string;
    name: string;
    year: number;
    category: string;
  }) => {
    if (data.id) {
      setBooks((prev) =>
        prev.map((p) => (p.id === data.id ? ({ ...p, ...data } as Book) : p)),
      );
    } else {
      const id = Date.now().toString();
      setBooks((prev) => [
        { id, name: data.name, year: data.year, category: data.category },
        ...prev,
      ]);
    }
    setOpenForm(false);
  };

  const handleEdit = (s: Book) => {
    setEditing(s);
    setOpenForm(true);
  };

  const handleDelete = (id: string) => {
    if (!confirm('Xác nhận xóa học sinh?')) return;
    setBooks((prev) => prev.filter((p) => p.id !== id));
  };

  const handleClearFilters = () => {
    setSearch('');
    setCategoryFilter('all');
    setSortBy('name');
    setSortDir('asc');
  };

  const filteredSorted = useMemo(() => {
    let out = books.slice();

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      out = out.filter((s) => s.name.toLowerCase().includes(q));
    }

    if (categoryFilter !== 'all') {
      out = out.filter((s) => s.category === categoryFilter);
    }

    out.sort((a, b) => {
      if (sortBy === 'name') {
        const r = a.name.localeCompare(b.name);
        return sortDir === 'asc' ? r : -r;
      } else {
        const r = a.year - b.year;
        return sortDir === 'asc' ? r : -r;
      }
    });

    return out;
  }, [books, search, categoryFilter, sortBy, sortDir]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Book Library Manager</h1>

      <div className="flex gap-4 mb-4">
        <Button variant="contained" color="primary" onClick={handleAddClick}>
          Add Book
        </Button>
      </div>

      <BookSearchSortFilter
        search={search}
        categoryFilter={categoryFilter}
        sortBy={sortBy}
        sortDir={sortDir}
        categorys={categorys}
        onSearchChange={setSearch}
        onCategoryChange={setCategoryFilter}
        onSortChange={(by, dir) => {
          setSortBy(by);
          setSortDir(dir);
        }}
        onClear={handleClearFilters}
      />

      <div className="mt-6">
        <BookList
          books={filteredSorted}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <BookForm
        open={openForm}
        initial={editing}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default App;
