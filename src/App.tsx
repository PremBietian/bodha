/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BodhaProvider } from './context/BodhaContext';
import { StudentLayout } from './layouts/StudentLayout';
import { TeacherLayout } from './layouts/TeacherLayout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { AssessmentResults } from './pages/student/AssessmentResults';
import { Assignments } from './pages/student/Assignments';
import { HomeworkSubmission } from './pages/student/HomeworkSubmission';
import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentProfile } from './pages/student/StudentProfile';
import { StudentProgress } from './pages/student/StudentProgress';
import { Analytics } from './pages/teacher/Analytics';
import { Assessments } from './pages/teacher/Assessments';
import { CreateTask } from './pages/teacher/CreateTask';
import { StudentDetail } from './pages/teacher/StudentDetail';
import { Students } from './pages/teacher/Students';
import { TeacherDashboard } from './pages/teacher/TeacherDashboard';
import { TeacherSettings } from './pages/teacher/TeacherSettings';
import { TeacherTasks } from './pages/teacher/TeacherTasks';
import { LiveTutor } from './pages/tutor/LiveTutor';

export default function App() {
  return (
    <BodhaProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Landing & Role Login */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />

          {/* Teacher Workspace */}
          <Route path="/teacher" element={<TeacherLayout />}>
            <Route index element={<TeacherDashboard />} />
            <Route path="tasks" element={<TeacherTasks />} />
            <Route path="tasks/new" element={<CreateTask />} />
            <Route path="students" element={<Students />} />
            <Route path="students/:studentId" element={<StudentDetail />} />
            <Route path="assessments" element={<Assessments />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<TeacherSettings />} />
          </Route>

          {/* Student Workspace */}
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<StudentDashboard />} />
            <Route path="assignments" element={<Assignments />} />
            <Route
              path="assignments/:assignmentId/submit"
              element={<HomeworkSubmission />}
            />
            <Route path="progress" element={<StudentProgress />} />
            <Route path="results" element={<AssessmentResults />} />
            <Route path="results/:assessmentId" element={<AssessmentResults />} />
            <Route path="profile" element={<StudentProfile />} />
          </Route>

          {/* Live AI Tutor Room (Full-viewport focus layout) */}
          <Route path="/student/tutor" element={<LiveTutor />} />
          <Route path="/student/tutor/:assignmentId" element={<LiveTutor />} />

          {/* Safe fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </BodhaProvider>
  );
}
