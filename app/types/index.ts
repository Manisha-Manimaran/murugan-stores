export interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
  badge?: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
  count: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  image: string;
}

export interface SocialLink {
  id: number;
  name: string;
  url: string;
  icon: string;
}
