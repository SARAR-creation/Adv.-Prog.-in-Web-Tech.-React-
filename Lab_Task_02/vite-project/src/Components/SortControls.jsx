function SortControls({ setSort }) {
  return (
    <div className="sort">
      <button onClick={() => setSort("name")}>Sort A-Z</button>
      <button onClick={() => setSort("gpa")}>Sort GPA</button>
      <button onClick={() => setSort("default")}>Default</button>
    </div>
  );
}

export default SortControls;