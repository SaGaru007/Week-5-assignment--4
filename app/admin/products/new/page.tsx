import ProductForm from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Add new product</h1>
      <ProductForm />
    </div>
  );
}