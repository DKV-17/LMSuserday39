import { useContext } from "react";
import { LMSContext } from "./LMScontext";

function StudentProfile() {
  const student = useContext(LMSContext);

  return (
    <div className="card">
      <h2>Student Profile</h2>

      <p>Name: {student.studentName}</p>
      <p>Profile: {student.profileInfo}</p>
    </div>
  );
}

export default StudentProfile;