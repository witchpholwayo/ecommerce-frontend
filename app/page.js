export default function Home() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-3xl font-bold mb-4">Welcome to E-commerce Frontend</h1>
      <p className="mb-8">Use the navigation above to manage customers, products, and orders.</p>

      <div className="flex justify-center gap-4">
        <a href="/customers" className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
          Customers
        </a>
        <a href="/products" className="px-6 py-3 bg-green-500 text-white rounded hover:bg-green-600 transition">
          Products
        </a>
        <a href="/orders" className="px-6 py-3 bg-purple-500 text-white rounded hover:bg-purple-600 transition">
          Orders
        </a>
      </div>
    </div>
  );
}