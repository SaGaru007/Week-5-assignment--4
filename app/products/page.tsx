import ProductCard from "@/components/ProductCard";

async function getProducts() {
  const res = await fetch("/api/products", {
    cache: "no-store",
  });

  return res.json();
}

export default async function Products() {
  const products = await getProducts();

  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}