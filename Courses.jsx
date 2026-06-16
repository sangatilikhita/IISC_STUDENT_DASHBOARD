function Courses() {
  const courses = [
    "Front End Development",
    "Programming in C",
    "Mathematics",
    "Digital Systems Design",
    "English",
    "Environmental Science",
  ];

  return (
    <div>
      <h1>Courses</h1>

      <div className="course-grid">
        {courses.map((course, index) => (
          <div className="course-card" key={index}>
            <h3>{course}</h3>
            <p>Credits: 4</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;