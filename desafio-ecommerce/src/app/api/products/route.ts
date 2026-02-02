import { getAllProducts } from "@/lib/products";
import { NextResponse } from "next/server";

export async function GET() {
    const products = getAllProducts();
    return NextResponse.json(products);
}