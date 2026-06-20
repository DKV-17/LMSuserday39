import { useContext } from "react";
import { LMSContext } from "./LMScontext";

function CourseList() {
  const student = useContext(LMSContext);

  return (
    <div className="card">
      <h2>Enrolled Courses</h2>

      <ul>
        {student.enrolledCourses.map((course, index) => (
          <li key={index}>{course}</li>
        ))}
      </ul>
    </div>
  );
}

export default CourseList;