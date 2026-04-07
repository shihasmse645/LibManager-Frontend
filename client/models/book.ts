export interface Book {
  id?: number;
  title: string;
  author: string;
  isbn?: string | null;
  category_id: number;
  category?: { name: string };
  total_copies: number;
  shelf_location?: string | null;
  description?: string | null;
}

export const bookFromJson = (json: any): Book => ({
  id: json.id,
  title: json.title,
  author: json.author,
  isbn: json.isbn,
  category_id: json.category_id,
  category: json.category,
  total_copies: json.total_copies,
  shelf_location: json.shelf_location,
  description: json.description,
});

export const bookToJson = (book: Book) => ({
  title: book.title,
  author: book.author,
  isbn: book.isbn,
  category_id: book.category_id,
  category: book.category,
  total_copies: book.total_copies,
  shelf_location: book.shelf_location,
  description: book.description,
});




