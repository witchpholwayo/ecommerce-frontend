"use client";

export default function Table({ columns, data }) {
  if (!Array.isArray(data)) data = [];

  return (
    <table className="border-collapse border border-gray-300 w-full text-left">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col} className="border p-2 bg-gray-100">{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className="even:bg-gray-50">
            {columns.map((col) => (
              <td key={col} className="border p-2">{row[col]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}