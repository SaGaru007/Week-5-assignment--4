import ProductCard from "@/components/ProductCard";

async function getProducts() {
  // Next.js server components need an absolute URL when fetching from the same
  // application. Using a relative path ("/api/products") on the server triggers
  // an "Invalid URL" error. We construct the base URL from an environment
  // variable (use NEXT_PUBLIC_BASE_URL in development or production) and fall
  // back to localhost for local dev.
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/products`, {
    cache: "no-store",
  });

  if (!res.ok) {
    // propagate error to caller so UI can decide how to render
    const text = await res.text();
    throw new Error(`Failed to fetch products: ${res.status} ${text}`);
  }

  return res.json();
}

export default async function Home() {
  try {
    const products = await getProducts();

    return (
      <div className="grid grid-cols-3 gap-6 p-6">
        {products.map((product: any) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    );
  } catch (error) {
    console.error("Home page failed to load products", error);
    return <p className="p-6">Unable to load products at this time.</p>;
  }
}