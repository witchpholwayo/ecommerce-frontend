"use client";

import { useState, useEffect } from "react";
import Table from "../../components/Table";
import Form from "../../components/Form";
import { fetchAPI } from "../../lib/api";

export default function Products() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      const res = await fetchAPI("/products");
      setData(Array.isArray(res) ? res : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createProduct = async (form) => {
    try {
      await fetchAPI("/products", { method: "POST", body: JSON.stringify(form) });
      alert("Product created");
      loadData();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold">Products</h1>
      <Form fields={["name", "price"]} onSubmit={createProduct} />
      <Table columns={["id", "name", "price"]} data={data} />
    </div>
  );
}