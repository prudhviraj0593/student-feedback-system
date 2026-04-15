/* eslint-disable react-hooks/set-state-in-effect */
import Sidebar from "../components/Sidebar";
import { useState, useEffect } from "react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("courses");
  const [courseName, setCourseName] = useState("");
  const [instructor, setInstructor] = useState("");
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [assignmentFile, setAssignmentFile] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);

  useEffect(() => {
    setCourses(
      JSON.parse(localStorage.getItem("courses")) || []
    );

    setSubmissions(
      JSON.parse(localStorage.getItem("submissions")) || []
    );

    setFeedbackList(
      JSON.parse(localStorage.getItem("feedback")) || []
    );
  }, []);

  // ================= ADD COURSE =================
  const addCourse = () => {
    if (!courseName || !instructor) return;

    const newCourse = {
      id: Date.now(),
      courseName,
      instructor,
      assignments: [],
    };

    const updated = [...courses, newCourse];
    localStorage.setItem("courses", JSON.stringify(updated));
    setCourses(updated);

    setCourseName("");
    setInstructor("");
  };

  // ================= ENROLL COUNT =================
  const getEnrolledCount = (courseId) => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    return users.filter((u) =>
      u.enrolledCourses?.includes(courseId)
    ).length;
  };

  // ================= DELETE COURSE =================
  const deleteCourse = (courseId) => {
    const updatedCourses = courses.filter(
      (course) => course.id !== courseId
    );

    localStorage.setItem(
      "courses",
      JSON.stringify(updatedCourses)
    );

    setCourses(updatedCourses);
  };

  // ================= UPLOAD ASSIGNMENT =================
  const uploadAssignment = () => {
    if (!selectedCourse || !assignmentFile) {
      alert("Select course and file");
      return;
    }

    const updatedCourses = courses.map((course) => {
      if (course.id === Number(selectedCourse)) {
        return {
          ...course,
          assignments: [
            ...(course.assignments || []),
            {
              id: Date.now(),
              fileName: assignmentFile.name,
            },
          ],
        };
      }
      return course;
    });

    localStorage.setItem(
      "courses",
      JSON.stringify(updatedCourses)
    );

    setCourses(updatedCourses);
    setAssignmentFile(null);

    alert("Assignment Uploaded ✅");
  };

  // ================= DELETE ASSIGNMENT =================
  const deleteAssignment = (courseId, assignmentId) => {
    const updatedCourses = courses.map((course) => {
      if (course.id === courseId) {
        return {
          ...course,
          assignments: course.assignments.filter(
            (a) => a.id !== assignmentId
          ),
        };
      }
      return course;
    });

    localStorage.setItem(
      "courses",
      JSON.stringify(updatedCourses)
    );

    setCourses(updatedCourses);
  };

  // ================= ASSIGN MARKS =================
  const assignMarks = (index, marks) => {
    const updated = [...submissions];
    updated[index].marks = marks;

    localStorage.setItem(
      "submissions",
      JSON.stringify(updated)
    );

    setSubmissions(updated);
  };

  const getCourseName = (courseId) => {
    const course = courses.find((c) => c.id === courseId);
    return course ? course.courseName : "Unknown";
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-10">
        <h2 className="text-2xl font-bold mb-6">
          Admin Dashboard
        </h2>

        {/* TABS */}
        <div className="flex gap-4 mb-8">
          <button onClick={() => setActiveTab("courses")} className="bg-indigo-600 text-white px-4 py-2 rounded">
            Courses
          </button>

          <button onClick={() => setActiveTab("assignments")} className="bg-purple-600 text-white px-4 py-2 rounded">
            Assignments
          </button>

          <button onClick={() => setActiveTab("submissions")} className="bg-pink-600 text-white px-4 py-2 rounded">
            Submissions
          </button>

          <button onClick={() => setActiveTab("feedback")} className="bg-cyan-600 text-white px-4 py-2 rounded">
            Feedback
          </button>
        </div>

        {/* ================= COURSES ================= */}
        {activeTab === "courses" && (
          <>
            <div className="bg-white p-6 mb-6 rounded shadow">
              <input
                placeholder="Course Name"
                className="border p-2 mr-2"
                value={courseName}
                onChange={(e) =>
                  setCourseName(e.target.value)
                }
              />

              <input
                placeholder="Instructor"
                className="border p-2 mr-2"
                value={instructor}
                onChange={(e) =>
                  setInstructor(e.target.value)
                }
              />

              <button
                onClick={addCourse}
                className="bg-indigo-600 text-white px-4 py-2"
              >
                Add Course
              </button>
            </div>

            {courses.map((course) => (
              <div key={course.id} className="bg-white p-6 mb-4 rounded shadow">
                <h3>{course.courseName}</h3>
                <p>Instructor: {course.instructor}</p>
                <p>Students Enrolled: {getEnrolledCount(course.id)}</p>

                <button
                  onClick={() => deleteCourse(course.id)}
                  className="bg-red-500 text-white px-3 py-1 mt-2 rounded"
                >
                  Delete
                </button>
              </div>
            ))}
          </>
        )}

        {/* ================= ASSIGNMENTS ================= */}
        {activeTab === "assignments" && (
          <>
            <div className="bg-white p-6 mb-6 rounded shadow">
              <select
                className="border p-2 mr-2"
                onChange={(e) =>
                  setSelectedCourse(e.target.value)
                }
              >
                <option>Select Course</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.courseName}
                  </option>
                ))}
              </select>

              <input
                type="file"
                onChange={(e) =>
                  setAssignmentFile(e.target.files[0])
                }
              />

              <button
                onClick={uploadAssignment}
                className="bg-indigo-600 text-white px-4 py-2 ml-2"
              >
                Upload
              </button>
            </div>

            {courses.map((course) =>
              course.assignments?.map((assignment) => {
                const submissionCount =
                  submissions.filter(
                    (s) =>
                      s.assignmentId === assignment.id
                  ).length;

                return (
                  <div key={assignment.id} className="bg-white p-6 mb-4 rounded shadow">
                    <p><b>Course:</b> {course.courseName}</p>
                    <p><b>File:</b> {assignment.fileName}</p>
                    <p><b>Submissions:</b> {submissionCount}</p>

                    <button
                      onClick={() =>
                        deleteAssignment(
                          course.id,
                          assignment.id
                        )
                      }
                      className="bg-red-500 text-white px-3 py-1 mt-2 rounded"
                    >
                      Delete Assignment
                    </button>
                  </div>
                );
              })
            )}
          </>
        )}

        {/* ================= SUBMISSIONS ================= */}
        {activeTab === "submissions" &&
          submissions.map((s, index) => (
            <div key={index} className="bg-white p-6 mb-4 rounded shadow">
              <p>Student ID: {s.studentId}</p>
              <p>Course: {getCourseName(s.courseId)}</p>

              <input
                type="number"
                placeholder="Marks"
                onChange={(e) =>
                  assignMarks(index, e.target.value)
                }
                className="border p-2"
              />

              <p>
                Marks: {s.marks ?? "Not Evaluated"}
              </p>
            </div>
          ))}

        {/* ================= FEEDBACK ================= */}
        {activeTab === "feedback" &&
          feedbackList.map((f, index) => (
            <div key={index} className="bg-white p-6 mb-4 rounded shadow">
              <p>Student: {f.student}</p>
              <p>Course: {getCourseName(f.courseId)}</p>
              <p>Rating: ⭐ {f.rating}</p>
              <p>{f.comment}</p>
            </div>
          ))}
      </div>
    </div>
  );
}