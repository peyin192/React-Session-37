import { Card, CardContent, IconButton, Typography } from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
import React from 'react';
import type { Book } from './types';

interface Props {
  book: Book;
  onEdit: (s: Book) => void;
  onDelete: (id: string) => void;
}

function BookItem({ book, onEdit, onDelete }: Props) {
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="flex items-center justify-between">
        <div>
          <Typography variant="h6" className="font-medium">
            {book.name}
          </Typography>
          <Typography variant="body2" className="text-sm text-gray-500">
            Year: {book.year} • Category: {book.category}
          </Typography>
        </div>

        <div className="flex items-center gap-2">
          <IconButton size="small" onClick={() => onEdit(book)} aria-label="edit">
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => onDelete(book.id)}
            aria-label="delete"
          >
            <Delete fontSize="small" />
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
}

export default BookItem;
