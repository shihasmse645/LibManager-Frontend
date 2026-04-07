export interface DashboardStats {
  total_books: number;
  total_categories: number;
  issued_books: number;
  returned_books: number;
}

// 🔁 fromJson (map backend → frontend)
export const dashboardFromJson = (json: any): DashboardStats => ({
  total_books: json.total_books,
  total_categories: json.total_categories,
  issued_books: json.total_issued,      // 🔥 mapping fix
  returned_books: json.total_returned,  // 🔥 mapping fix
});

// 🔁 toJson (not really needed here, but for consistency)
export const dashboardToJson = (data: DashboardStats) => ({
  total_books: data.total_books,
  total_categories: data.total_categories,
  total_issued: data.issued_books,
  total_returned: data.returned_books,
});