import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginForm from './frontend/login';
import SignupForm from './frontend/SignupForm';
import HomePage from './frontend/homepage';
import ProjectDetails from './frontend/ProjectDetails';
import AddTask from './frontend/AddTask';
import TaskDetails from './frontend/TaskDetails';
import LoggedOut from './LoggedOut';


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
        <Route path="/project/:id/add-task" element={<AddTask />} />
        <Route path="/project/:id/task/:taskId" element={<TaskDetails />} />
        <Route path="*" element={<h2>Page Not Found</h2>} />
         <Route path="/loggedout" element={<LoggedOut />} />

      </Routes>
    </Router>
  );
};

export default App;
