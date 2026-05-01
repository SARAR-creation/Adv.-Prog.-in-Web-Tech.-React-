function DashboardHeader({ total, favorites }) {
  return (
    <header className="header">
      <h1>🎓 Student Dashboard</h1>
      <p>Total Students: {total} | Favorites: {favorites}</p>
    </header>
  );
}

export default DashboardHeader;