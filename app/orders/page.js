"use client";

import { useState, useEffect } from "react";
import Table from "../../components/Table";
import { fetchAPI } from "../../lib/api";

export default function Orders() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      const res = await fetchAPI("/orders");
      setData(Array.isArray(res) ? res : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold">Orders</h1>
      <Table columns={["id", "customer_id", "total"]} data={data} />
    </div>
  );
}