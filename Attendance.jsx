function Attendance() {
  const subjects = [
    { name: "FED", attendance: 92 },
    { name: "Mathematics", attendance: 88 },
    { name: "DSD", attendance: 95 },
    { name: "Programming in C", attendance: 90 },
  ];

  return (
    <div>
      <h1>Attendance</h1>

      {subjects.map((subject, index) => (
        <div className="attendance-card" key={index}>
          <h3>{subject.name}</h3>

          <div className="progress">
            <div
              className="fill"
              style={{ width: `${subject.attendance}%` }}
            ></div>
          </div>

          <p>{subject.attendance}%</p>
        </div>
      ))}
    </div>
  );
}

export default Attendance;