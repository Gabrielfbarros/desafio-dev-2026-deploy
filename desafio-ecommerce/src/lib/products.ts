import products from "@/../products.json";
import { Product } from "@/types/product";

export function getAllProducts(): Product[] {
    return products;
}

export function getProductById (id: number): Product | undefined {
    return products.find(p => p.id === id);
}