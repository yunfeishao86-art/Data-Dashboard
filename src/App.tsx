import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import JointExamReport from './pages/analysis/JointExamReport';
import OnePointOneSegmentReport from './pages/analysis/OnePointOneSegmentReport';

// Courses Pages
import CourseList from './pages/courses/CourseList';
import CourseCreate from './pages/courses/CourseCreate';
import CourseOutline from './pages/courses/CourseOutline';
import LectureEditor from './pages/courses/LectureEditor';
import CourseDetail from './pages/courses/CourseDetail';

import Dashboard from './pages/dashboard/Dashboard';
import ComingSoon from './pages/ComingSoon';
import ClassReport from './pages/analysis/ClassReport';
import StudentBooklet from './pages/analysis/StudentBooklet';
import DistrictResources from './pages/questions/DistrictResources';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Courses Routes */}
        <Route path="/courses" element={<CourseList />} />
        <Route path="/courses/create" element={<CourseCreate />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/courses/:id/edit" element={<CourseOutline />} />
        <Route path="/courses/:id/lecture/:lectureId" element={<LectureEditor />} />

        {/* Analysis Routes */}
        <Route path="/analysis/joint-exam" element={<JointExamReport />} />
        <Route path="/analysis/one-point-one-segment" element={<OnePointOneSegmentReport />} />
        <Route path="/analysis/class" element={<ClassReport />} />
        <Route path="/analysis/student-booklet" element={<StudentBooklet />} />

        {/* Coming Soon Routes */}
        <Route path="/analysis/dashboard" element={<Dashboard />} />
        <Route path="/analysis/school" element={<ComingSoon />} />
        <Route path="/questions" element={<ComingSoon />} />
        <Route path="/questions/my" element={<ComingSoon />} />
        <Route path="/questions/school" element={<ComingSoon />} />
        <Route path="/questions/district" element={<DistrictResources />} />
        <Route path="/questions/peiyou" element={<ComingSoon />} />
        <Route path="/questions/bajian" element={<ComingSoon />} />
        <Route path="/questions/third-party" element={<ComingSoon />} />
        <Route path="/grading" element={<ComingSoon />} />
        <Route path="/prep" element={<ComingSoon />} />
        <Route path="/micro-classes" element={<ComingSoon />} />
      </Routes>
    </Router>
  );
}

export default App;
