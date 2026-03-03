export default function Admin() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <p className="mt-4">Manage products from here.</p>
      <a
        href="/admin/products/new"
        className="mt-6 inline-block bg-black text-white px-6 py-2 rounded"
      >
        Add New Product
      </a>
    </div>
  );
}