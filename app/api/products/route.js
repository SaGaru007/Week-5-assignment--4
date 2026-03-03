import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

// API route used by the front-end. Next.js will automatically serialize
// anything returned with `Response.json`, but if an error occurs we should
// catch it and send a proper JSON error instead of a full HTML error page
// (which the client was previously trying to parse).
export async function GET() {
  try {
    await connectDB();
    const products = await Product.find({});
    return Response.json(products);
  } catch (error) {
    console.error("/api/products error", error);
    return new Response(JSON.stringify({ error: "Failed to load products" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await connectDB();
    const product = new Product(body);
    const saved = await product.save();
    return new Response(JSON.stringify(saved), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("/api/products POST error", error);
    return new Response(JSON.stringify({ error: "Failed to create product" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
