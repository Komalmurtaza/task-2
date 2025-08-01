import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegistrationForm() {
  const [student, setStudent] = useState({
    name: "",
    roll: "",
    department: "",
    image: null
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setStudent((prev) => ({
      ...prev,
      [name]: files ? URL.createObjectURL(files[0]) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const stored = JSON.parse(localStorage.getItem("students")) || [];
    stored.push(student);
    localStorage.setItem("students", JSON.stringify(stored));
    navigate("/students");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Register Student</h2>
        <input name="name" placeholder="Name" className="w-full p-2 mb-4 border" onChange={handleChange} required />
        <input name="roll" placeholder="Roll Number" className="w-full p-2 mb-4 border" onChange={handleChange} required />
        <input name="department" placeholder="Department" className="w-full p-2 mb-4 border" onChange={handleChange} required />
        <input type="file" name="image" className="w-full mb-4" onChange={handleChange} required />
        <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">Submit</button>
      </form>
    </div>
  );
}
