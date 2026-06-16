function Results() {
  const results = [
    { subject: "FED", marks: 95, grade: "O" },
    { subject: "Mathematics", marks: 92, grade: "A+" },
    { subject: "DSD", marks: 89, grade: "O" },
    { subject: "Programming in C", marks: 94, grade: "O" },
  ];

  return (
    <div>
      <h1>Results</h1>

      <table>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Marks</th>
            <th>Grade</th>
          </tr>
        </thead>

        <tbody>
          {results.map((result, index) => (
            <tr key={index}>
              <td>{result.subject}</td>
              <td>{result.marks}</td>
              <td>{result.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Results;