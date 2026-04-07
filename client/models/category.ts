export interface Category {
  id?: number;
  name: string;
  description?: string | null;
}

export const categoryFromJson = (json: any): Category => ({
  id: json.id,
  name: json.name,
  description: json.description ?? null,
});

export const categoryToJson = (category: Category) => ({
  name: category.name,
  description: category.description ?? null,
});