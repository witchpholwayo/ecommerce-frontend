import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "E-commerce Frontend",
  description: "Next.js 15 + Tailwind",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="p-4">
        <nav className="mb-4 space-x-4">
          <Link href="/" className="text-blue-500">Dashboard</Link>
          <Link href="/customers" className="text-blue-500">Customers</Link>
          <Link href="/products" className="text-blue-500">Products</Link>
          <Link href="/orders" className="text-blue-500">Orders</Link>
          <Link href="/orders/create" className="text-blue-500">Create Order</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}