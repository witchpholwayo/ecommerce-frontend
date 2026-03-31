"use client";

import { useState, useEffect } from "react";
import Form from "../../../components/Form";
import { fetchAPI } from "../../../lib/api";

export default function CreateOrder() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCustomers = async () => {
      try {
        const res = await fetchAPI("/customers");
        setCustomers(Array.isArray(res) ? res : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getCustomers();
  }, []);

  const create = async (form) => {
    try {
      await fetchAPI("/orders", {
        method: "POST",
        body: JSON.stringify({
          customer_id: Number(form.customer_id),
          total: Number(form.total),
        }),
      });
      alert("Order created");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  if (loading) return <p>Loading customers...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-lg font-bold mb-4">Create Order</h1>
      <Form
        fields={["customer_id", "total"]}
        onSubmit={create}
        dropdown={{
          customer_id: customers.map((c) => ({ value: c.id, label: c.name })),
        }}
      />
    </div>
  );
}