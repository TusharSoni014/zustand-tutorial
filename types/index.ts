export type Product = {
  id: number
  title: string
  description: string
  price: number
  thumbnail: string
  category: string
  rating: number
  brand?: string
}

export type CartItem = {
  product: Product
  quantity: number
}

export type ProductsResponse = {
  products: Product[]
  total: number
}
