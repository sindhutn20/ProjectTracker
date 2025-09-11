import React, { useState, useEffect } from 'react';
import { FaUserCircle, FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './homepage.css';

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showUserInfo, setShowUserInfo] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({ title: '', description: '' });
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  
  useEffect(() => {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, []);


  useEffect(() => {
    if (projects.length > 0) {
      localStorage.setItem('projects', JSON.stringify(projects));
    }
  }, [projects]);


  useEffect(() => {
    if (token) {
      fetchUser();
    } else {
      setUser(null);
      localStorage.removeItem('user');
    }
  }, [token]);

  
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }, [user]);

  const fetchUser = async () => {
    try {
      const res = await fetch('https://projecttracker-1-e0dl.onrender.com/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        console.log('Fetched user:', data);
        setUser(data);
        localStorage.setItem('user', JSON.stringify(data)); 
      } else {
        handleLogout();
      }
    } catch (err) {
      console.error('Failed to fetch user:', err);
      handleLogout();
    }
  };

  const handleUserIconClick = () => {
    setShowUserInfo(!showUserInfo);
  };

const handleLogout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  setUser(null);
  navigate('/loggedout'); 
};



  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProject = () => {
    if (newProject.title.trim()) {
      const updatedProjects = [
        ...projects,
        {
          id: Date.now(),
          title: newProject.title,
          description: newProject.description,
          assignee: 'Not Assigned',
          dueDate: 'Not Set',
          status: 'Pending',
          priority: 'Low',
        },
      ];
      setProjects(updatedProjects);
      localStorage.setItem('projects', JSON.stringify(updatedProjects)); 
      setNewProject({ title: '', description: '' });
      setShowModal(false);
    }
  };

  return (
    <div className="home-container">
      <div className="header-bar">
        <h1 className="page-heading">Project Tracker</h1>

        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

         
          {user?.role === 'Administrator' && (
            <button className="add-button" onClick={() => setShowModal(true)}>
              <FaPlus />
            </button>
          )}
        </div>

        <div className="user-icon" onClick={handleUserIconClick}>
          <FaUserCircle size={28} />
          {showUserInfo && user && (
            <div className="user-info-popup">
              <p><em>Name: {user.name}</em></p>
              <p><em>Email: {user.email}</em></p>
              <p><em>Role: {user.role}</em></p>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>

      <div className="project-list">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="project-card"
            onClick={() => navigate(`/project/${project.id}`, { state: { project } })}
            style={{ cursor: 'pointer' }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add New Project</h2>
            <input
              type="text"
              placeholder="Project Title"
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
            />
            <textarea
              placeholder="Project Description"
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            />
            <div className="modal-buttons">
              <button onClick={handleAddProject}>Add</button>
              <button onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
