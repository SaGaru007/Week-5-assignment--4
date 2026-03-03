export default function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">
      <div className="text-xl font-bold">MyStore</div>

      <div className="flex gap-6 items-center">
        <a href="/">Home</a>
        <a href="/products">Products</a>

        <input
          type="text"
          placeholder="Search..."
          className="px-3 py-1 text-black rounded"
        />

        <a href="/cart">Cart</a>
        <a href="/login">Login</a>
        <a href="/signup">Signup</a>
      </div>
    </nav>
  );
}