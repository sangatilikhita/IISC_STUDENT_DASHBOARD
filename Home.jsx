import campus from "../assets/campus.jpg";

function Home() {
  return (
    <>
      <div className="hero">
        <img src={campus} alt="Campus" />

        <div className="hero-text">
          <h1>IISC Student Academic Dashboard</h1>
          <p>
            Welcome to the academic portal for B.Tech First Year students.
          </p>
        </div>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h2>92%</h2>
          <p>Attendance</p>
        </div>

        <div className="stat-card">
          <h2>9.1</h2>
          <p>CGPA</p>
        </div>

        <div className="stat-card">
          <h2>6</h2>
          <p>Courses</p>
        </div>

        <div className="stat-card">
          <h2>12</h2>
          <p>Assignments</p>
        </div>
      </div>
    </>
  );
}

export default Home;