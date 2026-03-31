"use client";

import { useState, useEffect } from "react";
import Table from "../../components/Table";
import Form from "../../components/Form";
import { fetchAPI } from "../../lib/api";

export default function Customers() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      const res = await fetchAPI("/customers");
      setData(Array.isArray(res) ? res : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createCustomer = async (form) => {
    try {
      await fetchAPI("/customers", { method: "POST", body: JSON.stringify(form) });
      alert("Customer created");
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
      <h1 className="text-lg font-bold">Customers</h1>
      <Form fields={["name", "email"]} onSubmit={createCustomer} />
      <Table columns={["id", "name", "email"]} data={data} />
    </div>
  );
}