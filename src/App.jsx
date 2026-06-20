import { LMSContext } from "./LMScontext";
import StudentProfile from "./Studentprofile";
import CourseList from "./Courselist";
import "./App.css";

function App() {
  const studentData = {
    studentName: "Deepal",
    enrolledCourses: [
      "React JS",
      "JavaScript",
      "HTML & CSS"
    ],
    profileInfo: "Frontend Developer Student"
  };

  return (
    <LMSContext.Provider value={studentData}>
      <div className="container">
        <h1>LMS User Context</h1>

        <StudentProfile />
        <CourseList />
      </div>
    </LMSContext.Provider>
  );
}

export default App;
