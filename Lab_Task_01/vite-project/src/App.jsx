import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";

function App() {
  const students = [
    {
      id: 1,
      name: "Sarar",
      avatar: "https://i.pravatar.cc/150?img=1",
      gpa: 3.8,
      major: "CSE",
    },
    {
      id: 2,
      name: "Sanim",
      avatar: "https://i.pravatar.cc/150?img=2",
      gpa: 3.5,
      major: "EEE",
    },
    {
      id: 3,
      name: "Pappu",
      avatar: "https://i.pravatar.cc/150?img=3",
      gpa: 3.9,
      major: "BBA",
    },
    {
      id: 4,
      name: "Mahira",
      avatar: "https://i.pravatar.cc/150?img=4",
      gpa: 3.7,
      major: "CSE",
    },
  ];

  return (
    <div className="app">
      <DashboardHeader />

      <div className="card-container">
        {students.map((student) => (
          <StudentCard key={student.id} {...student} />
        ))}
      </div>
    </div>
  );
}

export default App;