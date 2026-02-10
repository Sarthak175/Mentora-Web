function CourseTiles() {
  const courses = [
    { name: "Mathematics", color: "#dbeafe" },
    { name: "Physics", color: "#fee2e2" },
    { name: "Programming", color: "#dcfce7" },
    { name: "Chemistry", color: "#fef9c3" }
  ];

  return (
    <div className="course-grid">
      {courses.map(c => (
        <div
          key={c.name}
          className="course-tile"
          style={{ background: c.color }}
        >
          {c.name}
        </div>
      ))}
    </div>
  );
}

export default CourseTiles;
