export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string | null;
  courseCount?: number;
  children?: Category[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCategoryDTO {
  name: string;
  description?: string;
  parentId?: string;
}

export interface UpdateCategoryDTO {
  name?: string;
  description?: string;
  parentId?: string | null;
}

export interface CategoryNodes {
  id: string;
  name: string;
  courseCount: number;
  children: CategoryNodes[];
}
