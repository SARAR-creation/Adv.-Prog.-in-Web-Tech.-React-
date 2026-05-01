import { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";

export default function AddStudentForm() {
  const { addStudent } = useContext(StudentContext);

  const [form, setForm] = useState({
    name: "",
    id: "",
    major: "",
    gpa: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.id || !form.major) {
      setError("All fields required");
      return;
    }

    if (form.gpa < 0 || form.gpa > 4) {
      setError("GPA must be 0–4");
      return;
    }

    addStudent(form);
    setForm({ name: "", id: "", major: "", gpa: "" });
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="ID" onChange={(e) => setForm({ ...form, id: e.target.value })} />
      <input placeholder="Major" onChange={(e) => setForm({ ...form, major: e.target.value })} />
      <input placeholder="GPA" onChange={(e) => setForm({ ...form, gpa: e.target.value })} />

      {error && <p>{error}</p>}

      <button type="submit">Add</button>
    </form>
  );
}