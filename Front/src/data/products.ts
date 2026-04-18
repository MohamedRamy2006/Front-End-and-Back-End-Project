export type Product = {
  id: string
  name: string
  originalPrice: number
  discountPrice?: number
  image: string
  category: string
  isNew: boolean
}
export const products: Product[] = [
  { id: "1", name: "Black Oversized Hoodie", originalPrice: 89, image: "🧥", category: "Men's Wear", isNew: true },
  { id: "2", name: "Slim Fit Trousers", originalPrice: 65, image: "👖", category: "Men's Wear", isNew: false },
  { id: "3", name: "Elegant Midi Dress", originalPrice: 120, image: "👗", category: "Women's Wear", isNew: true },
  { id: "4", name: "Leather Handbag", originalPrice: 150, image: "👜", category: "Accessories", isNew: true },
  { id: "5", name: "White Sneakers", originalPrice: 95, image: "👟", category: "Footwear", isNew: false },
  { id: "6", name: "Wool Coat", originalPrice: 200, image: "🧣", category: "Women's Wear", isNew: false },
  { id: "7", name: "Silver Necklace", originalPrice: 45, image: "📿", category: "Accessories", isNew: true },
  { id: "8", name: "Running Shoes", originalPrice: 110, image: "👠", category: "Footwear", isNew: false },
]