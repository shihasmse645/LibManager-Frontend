export interface IssuedBook {
  id?: number;

  book_id: number;
  book?: {
    title: string;
    isbn?: string | null;
  };

  student_name: string;
  student_identifier: string;

  issue_date: string;   // YYYY-MM-DD
  due_date: string;     // YYYY-MM-DD
  return_date?: string | null;

  status: string;

  fine_amount?: number | null;
}

export const issuedBookFromJson = (json: any): IssuedBook => ({
  id: json.id,

  book_id: json.book_id,
  book: json.book
    ? {
        title: json.book.title,
        isbn: json.book.isbn ?? null,
      }
    : undefined,

  student_name: json.student_name,
  student_identifier: json.student_identifier,

  issue_date: json.issue_date,
  due_date: json.due_date,
  return_date: json.return_date ?? null,

  status: json.status,

  // 🔥 IMPORTANT FIX
  fine_amount:
    json.fine_amount !== null && json.fine_amount !== undefined
      ? Number(json.fine_amount)
      : null,
});

export const issuedBookToJson = (issuedBook: IssuedBook) => ({
  book_id: issuedBook.book_id,
  student_name: issuedBook.student_name,
  student_identifier: issuedBook.student_identifier,
  issue_date: issuedBook.issue_date,
  due_date: issuedBook.due_date,
});