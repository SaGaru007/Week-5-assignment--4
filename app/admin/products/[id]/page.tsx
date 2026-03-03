import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import ProductForm from "@/components/ProductForm";

interface Params {
  params: { id: string };
}

export default async function EditProductPage({ params }: Params) {
  await connectDB();
  const product = await Product.findById(params.id);

  if (!product) {
    return <p className="p-6">Product not found</p>;
  }

  // convert mongoose document to plain object so serialization works
  const initialData = JSON.parse(JSON.stringify(product));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit product</h1>
      <ProductForm initialData={initialData} />
    </div>
  );
}