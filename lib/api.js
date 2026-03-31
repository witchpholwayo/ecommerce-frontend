// lib/api.js

// แก้เป็น URL ของ API จริงที่ deploy บน Vercel
const API_BASE = "https://ecommerce-api-project-beta.vercel.app/api";

export async function fetchAPI(endpoint, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });

    let data;
    try {
      data = await res.json();
    } catch {
      data = null; // ถ้า response ไม่ใช่ JSON
    }

    if (!res.ok) {
      // ใช้ข้อความ error จาก backend หรือ fallback เป็น status code
      const msg = data?.message || data?.error || `Error ${res.status}: ${res.statusText}`;
      throw new Error(msg);
    }

    return data;
  } catch (err) {
    // catch network errors
    throw new Error(err.message || "Network Error");
  }
}