"use client";

import { useRouter } from "next/navigation";

interface DeleteProps {
  id: string;
}

export default function DeleteProductButton({ id }: DeleteProps) {
  const router = useRouter();
  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (!res.ok && res.status !== 204) {
        const text = await res.text();
        throw new Error(`${res.status} ${text}`);
      }
      router.refresh();
    } catch (err) {
      console.error("Delete failed", err);
      alert("Unable to delete product");
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="text-red-600 hover:underline text-sm"
    >
      Delete
    </button>
  );
}