import React, { useEffect, useState } from "react";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({ name: "", roll: "", department: "", image: null });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(stored);
  }, []);

  const handleDelete = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditData(students[index]);
  };

  const handleSave = () => {
    const updated = [...students];
    updated[editIndex] = editData;
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
    setEditIndex(null);
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6">Registered Students</h2>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
        {students.map((s, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow-lg">
            {s.image && <img src={s.image} alt="Student" className="w-full h-40 object-cover rounded-md mb-4" />}
            {editIndex === index ? (
              <>
                <input value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} className="w-full mb-2 border p-1"/>
                <input value={editData.roll} onChange={(e) => setEditData({ ...editData, roll: e.target.value })} className="w-full mb-2 border p-1"/>
                <input value={editData.department} onChange={(e) => setEditData({ ...editData, department: e.target.value })} className="w-full mb-2 border p-1"/>
                <button onClick={handleSave} className="bg-green-500 text-white px-3 py-1 rounded mr-2">Save</button>
              </>
            ) : (
              <>
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <p>Roll: {s.roll}</p>
                <p>Department: {s.department}</p>
                <div className="mt-3 flex justify-between">
                  <button onClick={() => handleEdit(index)} className="bg-yellow-400 px-3 py-1 rounded">Edit</button>
                  <button onClick={() => handleDelete(index)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
