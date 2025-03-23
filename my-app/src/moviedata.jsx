import { useState } from "react";

export default function SeatLayoutForm() {
  const [sections, setSections] = useState([]);
  const [sectionName, setSectionName] = useState("");
  const [price, setPrice] = useState("");
  const [rows, setRows] = useState([]);

  const addRow = () => {
    setRows([...rows, { name: "", seat_count: "", Gap: "" }]);
  };

  const handleRowChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = value;
    setRows(updatedRows);
  };

  const addSection = () => {
    setSections([...sections, { name: sectionName, price, rows }]);
    setSectionName("");
    setPrice("");
    setRows([]);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Seat Layout Input</h2>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Section Name (e.g., Normal, VIP)"
          className="border p-2 w-full"
          value={sectionName}
          onChange={(e) => setSectionName(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <input
          type="number"
          placeholder="Price"
          className="border p-2 w-full"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <h3 className="text-xl font-semibold mb-2">Seat Rows</h3>
      {rows.map((row, index) => (
        <div key={index} className="flex space-x-2 mb-2">
          <input
            type="text"
            placeholder="Row Name (e.g., A, B)"
            className="border p-2 w-1/3"
            value={row.name}
            onChange={(e) => handleRowChange(index, "name", e.target.value)}
          />
          <input
            type="number"
            placeholder="Seat Count"
            className="border p-2 w-1/3"
            value={row.seat_count}
            onChange={(e) => handleRowChange(index, "seat_count", e.target.value)}
          />
          <input
            type="text"
            placeholder="Gaps (comma-separated)"
            className="border p-2 w-1/3"
            value={row.Gap}
            onChange={(e) => handleRowChange(index, "Gap", e.target.value)}
          />
        </div>
      ))}

      <button onClick={addRow} className="bg-blue-500 text-white p-2 rounded mb-4">
        Add Row
      </button>

      <button onClick={addSection} className="bg-green-500 text-white p-2 rounded">
        Add Section
      </button>

      <h3 className="text-xl font-semibold mt-4">Generated Layout:</h3>
      <pre className="bg-gray-100 p-4 rounded text-sm">{JSON.stringify(sections, null, 2)}</pre>
    </div>
  );
}
