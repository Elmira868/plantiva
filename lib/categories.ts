
export type Category = {
  image: string;
  title: string;
  href: string;
  slug: string;
  description: string;
};

export const categories: Category[] = [
  {
    image: "/categories/garden-plants.jpg",
    title: "Garden Plants",
    href: "/categories/garden-plants",
    slug: "garden-plants",
    description: "Discover beautiful plants for your garden.",
  },
  {
    image: "/categories/house-plants.jpg",
    title: "House Plants",
    href: "/categories/house-plants",
    slug: "house-plants",
    description: "Bring nature into your home.",
  },
  {
    image: "/categories/office-plants.jpg",
    title: "Office Plants",
    href: "/categories/office-plants",
    slug: "office-plants",
    description: "Make your workspace more beautiful.",
  },
  {
    image: "/categories/small-plants.jpg",
    title: "Small Plants",
    href: "/categories/small-plants",
    slug: "small-plants",
    description: "Explore our small plant collection.",
  },
  {
    image: "/categories/succulent.jpg",
    title: "Succulents",
    href: "/categories/succulents",
    slug: "succulents",
    description: "Discover beautiful succulents.",
  },
];
