/* eslint-disable react-hooks/set-state-in-effect */
import Sidebar from "../components/Sidebar";
import { useState, useEffect } from "react";
import RatingStars from "../components/RatingStars";
import BookSearch from "../components/BookSearch";

export default function StudentDashboard() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );

  const [activeTab, setActiveTab] = useState("courses");
  const [courses, setCourses] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const storedCourses =
      JSON.parse(localStorage.getItem("courses")) || [];

    const enrolledCourses = storedCourses.filter((course) =>
      user?.enrolledCourses?.includes(course.id)
    );

    setCourses(enrolledCourses);

    setSubmissions(
      JSON.parse(localStorage.getItem("submissions")) || []
    );
  }, [user]);

  const allCourses =
    JSON.parse(localStorage.getItem("courses")) || [];

  // ================= ENROLL (FIXED) =================
  const handleEnroll = (courseId) => {
    let users =
      JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) => {
      if (u.id === user.id) {
        const updatedUser = {
          ...u,
          enrolledCourses: [
            ...(u.enrolledCourses || []),
            courseId,
          ],
        };
        return updatedUser;
      }
      return u;
    });

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    const updatedUser = updatedUsers.find(
      (u) => u.id === user.id
    );

    localStorage.setItem(
      "currentUser",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);

    alert("Enrollment Successful ✅");
  };

  // ================= UPLOAD ANSWER =================
  const uploadAnswer = (assignmentId, courseId, file) => {
    if (!file) return;

    const newSubmission = {
      assignmentId,
      courseId,
      studentId: user.id,
      fileName: file.name,
      marks: null,
    };

    const updatedSubmissions = [
      ...submissions,
      newSubmission,
    ];

    localStorage.setItem(
      "submissions",
      JSON.stringify(updatedSubmissions)
    );

    setSubmissions(updatedSubmissions);
    alert("Assignment Submitted!");
  };

  // ================= DELETE ANSWER =================
  const deleteAnswer = (assignmentId) => {
    const updated = submissions.filter(
      (s) =>
        !(
          s.assignmentId === assignmentId &&
          s.studentId === user.id
        )
    );

    localStorage.setItem(
      "submissions",
      JSON.stringify(updated)
    );

    setSubmissions(updated);
    alert("Submission Deleted!");
  };

  // ================= FEEDBACK =================
  const submitFeedback = (courseId, rating, comment) => {
    const feedback =
      JSON.parse(localStorage.getItem("feedback")) || [];

    const alreadySubmitted = feedback.find(
      (f) =>
        f.courseId === courseId &&
        f.student === user.username
    );

    if (alreadySubmitted) {
      alert("You already submitted feedback.");
      return;
    }

    const updatedFeedback = [
      ...feedback,
      {
        courseId,
        rating,
        comment,
        student: user.username,
      },
    ];

    localStorage.setItem(
      "feedback",
      JSON.stringify(updatedFeedback)
    );

    alert("Feedback Submitted!");
  };

  const tabStyle = (tab) =>
    `px-5 py-2 rounded-full transition-all duration-300 ${
      activeTab === tab
        ? "bg-indigo-600 text-white shadow-lg"
        : "bg-white text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-10">
        {/* HEADER */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-2xl shadow-lg mb-8">
          <h2 className="text-3xl font-bold">
            Welcome, {user?.username}
          </h2>
          <p className="mt-1 opacity-90">
            Manage your courses, assignments & feedback
          </p>
        </div>

        {/* TABS */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("courses")}
            className={tabStyle("courses")}
          >
            Courses
          </button>

          <button
            onClick={() => setActiveTab("assignments")}
            className={tabStyle("assignments")}
          >
            Assignments
          </button>

          <button
            onClick={() => setActiveTab("feedback")}
            className={tabStyle("feedback")}
          >
            Feedback
          </button>

          <button
            onClick={() => setActiveTab("resources")}
            className={tabStyle("resources")}
          >
            Resources
          </button>
        </div>



        {/* ================= COURSES ================= */}
        {activeTab === "courses" &&
          allCourses.map((course) => {
            const enrolled =
              user?.enrolledCourses?.includes(course.id);

            return (
              <div
                key={course.id}
                className="bg-white p-6 mb-6 rounded-2xl shadow-md"
              >
                <h3 className="text-xl font-semibold">
                  {course.courseName}
                </h3>

                <p className="text-gray-600 mt-1">
                  Instructor: {course.instructor}
                </p>

                {!enrolled && (
                  <button
                    onClick={() =>
                      handleEnroll(course.id)
                    }
                    className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
                  >
                    Enroll
                  </button>
                )}

                {enrolled && (
                  <span className="inline-block mt-4 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    Enrolled ✅
                  </span>
                )}
              </div>
            );
          })}

        {/* ================= ASSIGNMENTS ================= */}
        {activeTab === "assignments" &&
          courses.map((course) => (
            <div
              key={course.id}
              className="bg-white p-6 mb-6 rounded-2xl shadow-md"
            >
              <h3 className="text-xl font-semibold mb-4">
                {course.courseName}
              </h3>

              {course.assignments?.map((assignment) => {
                const mySubmission =
                  submissions.find(
                    (s) =>
                      s.assignmentId ===
                        assignment.id &&
                      s.studentId === user.id
                  );

                return (
                  <div key={assignment.id} className="mt-4">
                    <p>{assignment.fileName}</p>

                    {!mySubmission && (
                      <input
                        type="file"
                        onChange={(e) =>
                          uploadAnswer(
                            assignment.id,
                            course.id,
                            e.target.files[0]
                          )
                        }
                      />
                    )}

                    {mySubmission && (
                      <div>
                        <p>
                          Submitted:
                          {mySubmission.fileName}
                        </p>
                        <p>
                          Marks:
                          {mySubmission.marks ??
                            "Not Evaluated"}
                        </p>

                        <button
                          onClick={() =>
                            deleteAnswer(
                              assignment.id
                            )
                          }
                          className="bg-red-500 text-white px-3 py-1 rounded mt-2"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

        {/* ================= FEEDBACK ================= */}
        {activeTab === "feedback" &&
          courses.map((course) => (
            <div
              key={course.id}
              className="bg-white p-6 mb-6 rounded-2xl shadow-md"
            >
              <h3 className="text-xl font-semibold">
                {course.courseName}
              </h3>

              <RatingStars
                onSubmit={(rating, comment) =>
                  submitFeedback(
                    course.id,
                    rating,
                    comment
                  )
                }
              />
            </div>
          ))}

        {/* ================= RESOURCES ================= */}
        {activeTab === "resources" && <BookSearch />}
      </div>
    </div>
  );
}