import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Layouts
import StudentLayout from "./pages/student/route";
import FacultyLayout from "./pages/faculty/route";
import AdminLayout from "./pages/admin/route";

// Student
import StudentOverview from "./pages/student/index";
import StudentProfile from "./pages/student/profile";
import StudentAttendance from "./pages/student/attendance";
import StudentMarks from "./pages/student/marks";
import StudentCoding from "./pages/student/coding";
import StudentMcq from "./pages/student/mcq";
import StudentAi from "./pages/student/ai";
import StudentRecommendations from "./pages/student/recommendations";
import StudentLeaderboard from "./pages/student/leaderboard";
import StudentAnalytics from "./pages/student/analytics";

// Faculty
import FacultyOverview from "./pages/faculty/index";
import FacultyStudents from "./pages/faculty/students";
import FacultyAttendance from "./pages/faculty/attendance";
import FacultyMarks from "./pages/faculty/marks";
import FacultyCoding from "./pages/faculty/coding";
import FacultyMcq from "./pages/faculty/mcq";
import FacultyAtRisk from "./pages/faculty/at-risk";
import FacultyReports from "./pages/faculty/reports";

// Admin
import AdminOverview from "./pages/admin/index";
import AdminStudents from "./pages/admin/students";
import AdminFaculty from "./pages/admin/faculty";
import AdminDepartments from "./pages/admin/departments";
import AdminSubjects from "./pages/admin/subjects";
import AdminAnalytics from "./pages/admin/analytics";

export default function App() {
    return (
        <Router>
            <Routes>
                {/* Public */}
                <Route path="/" element={<><Navbar /><Landing /></>} />
                <Route path="/login" element={<><Navbar /><Login /></>} />
                <Route path="/register" element={<><Navbar /><Register /></>} />

                {/* Student */}
                <Route path="/student" element={<StudentLayout />}>
                    <Route index element={<StudentOverview />} />
                    <Route path="profile" element={<StudentProfile />} />
                    <Route path="attendance" element={<StudentAttendance />} />
                    <Route path="marks" element={<StudentMarks />} />
                    <Route path="coding" element={<StudentCoding />} />
                    <Route path="mcq" element={<StudentMcq />} />
                    <Route path="ai" element={<StudentAi />} />
                    <Route path="recommendations" element={<StudentRecommendations />} />
                    <Route path="leaderboard" element={<StudentLeaderboard />} />
                    <Route path="analytics" element={<StudentAnalytics />} />

                    {/* Alias for dashboard redirect from legacy */}
                    <Route path="dashboard" element={<Navigate to="/student" replace />} />
                </Route>

                {/* Faculty */}
                <Route path="/faculty" element={<FacultyLayout />}>
                    <Route index element={<FacultyOverview />} />
                    <Route path="students" element={<FacultyStudents />} />
                    <Route path="attendance" element={<FacultyAttendance />} />
                    <Route path="marks" element={<FacultyMarks />} />
                    <Route path="coding" element={<FacultyCoding />} />
                    <Route path="mcq" element={<FacultyMcq />} />
                    <Route path="at-risk" element={<FacultyAtRisk />} />
                    <Route path="reports" element={<FacultyReports />} />

                    <Route path="dashboard" element={<Navigate to="/faculty" replace />} />
                </Route>

                {/* Admin */}
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminOverview />} />
                    <Route path="students" element={<AdminStudents />} />
                    <Route path="faculty" element={<AdminFaculty />} />
                    <Route path="departments" element={<AdminDepartments />} />
                    <Route path="subjects" element={<AdminSubjects />} />
                    <Route path="analytics" element={<AdminAnalytics />} />

                    <Route path="dashboard" element={<Navigate to="/admin" replace />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}
