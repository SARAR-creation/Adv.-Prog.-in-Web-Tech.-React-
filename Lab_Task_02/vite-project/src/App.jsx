import { useState, useEffect } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";

function App() {
  const [students, setStudents] = useState([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState(0);

  // fake API
  useEffect(() => {
    setTimeout(() => {
      setStudents([
        { id: 1, name: "Sarar", gpa: 3.8, major: "CSE", avatar: "https://i.pravatar.cc/150?img=1" },
        { id: 2, name: "Sanim", gpa: 3.5, major: "EEE", avatar: "https://i.pravatar.cc/150?img=2" },
        { id: 3, name: "Pappu", gpa: 3.9, major: "BBA", avatar: "https://i.pravatar.cc/150?img=3" },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  // search filter
  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.major.toLowerCase().includes(query.toLowerCase())
  );

  // sorting
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "gpa") return b.gpa - a.gpa;
    return 0;
  });

  // dynamic title
  useEffect(() => {
    document.title = `Dashboard — ${sorted.length} Students`;
  }, [sorted.length]);

  const handleFavorite = (isFav) => {
    setFavorites((prev) => prev + (isFav ? 1 : -1));
  };

  if (loading) return <h2>Loading students...</h2>;

  return (
    <div>
      <DashboardHeader total={sorted.length} favorites={favorites} />

      <SearchBar query={query} setQuery={setQuery} />
      <SortControls setSort={setSort} />

      <div className="card-container">
        {sorted.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onFavorite={handleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default App;