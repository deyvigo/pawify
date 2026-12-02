import { ProductResponseDTO } from "../types";
import { Product } from "../types/product";

export function mapProduct(product: ProductResponseDTO): Product {
  const images = [...(product.images || [])].sort((a, b) => a.id - b.id);
  const imageUrls = images.map((image) => image.url);

  return {
    productId: product.id,
    name: product.name,
    image: imageUrls[0] || "https://picsum.photos/seed/default/300/300",
    images: imageUrls,
    price: product.price,
    rating: product.rating,
    sold: product.sold_count,
    description: product.description,
    stock: product.stock,
    share_code: product.share_code,
    active: product.active,
    brand: product.brand?.name,
    category: product.category?.name,
    sub_category: product.sub_category?.name,
  };
}
