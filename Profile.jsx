import student from "../assets/student.jpg";

function Profile() {
  return (
    <div className="profile-card">
      <img src={student} alt="Student" />

      <h2>Sangati Likhita</h2>

      <p>B.Tech Computer Science Engineering</p>
      <p>1st Year</p>
      <p>Section A</p>
      <p>IISC University</p>
    </div>
  );
}

export default Profile;