import React from "react";

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    price: number;
    image?: string;
    description?: string;
    category?: string;
    stock?: number;
    // …other fields as needed
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="border p-4">
        <img
        src={product.image || "/placeholder.png"}
        alt={product.name}
        className="w-full h-48 object-cover mb-2"
      />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-sm text-gray-600">${product.price}</p>
    </div>
  );
}