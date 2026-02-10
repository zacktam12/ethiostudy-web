import { CourseCardProps } from "@/components/dashboard/CourseCard";

export interface WishlistItem extends CourseCardProps {}

export interface WishlistState {
  items: WishlistItem[];
}
