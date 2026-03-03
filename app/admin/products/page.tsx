import Link from "next/link";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import DeleteProductButton from "@/components/DeleteProductButton";

async function getProducts() {
  await connectDB();
  return Product.find({});
}

export default async function AdminProductsPage() {
  let products = await getProducts();
  // convert mongoose documents to plain objects with string ids for serialization
  products = products.map((p: any) => ({
    ...p.toObject(),
    _id: p._id.toString(),
  }));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <Link
        href="/admin/products/new"
        className="inline-block mb-4 bg-black text-white px-4 py-2 rounded"
      >
        + New product
      </Link>
      <div className="space-y-2">
        {products.map((p: any) => (
          <div
            key={p._id}
            className="flex items-center justify-between border p-2 rounded"
          >
            <div>
              <span className="font-medium">{p.name}</span> – ${p.price}
            </div>
            <div className="space-x-2">
              <Link
                href={`/admin/products/${p._id}`}
                className="text-blue-600 hover:underline text-sm"
              >
                Edit
              </Link>
              <DeleteProductButton id={p._id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}