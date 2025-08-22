// import React, { useEffect, useState } from 'react';
// import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
// import { FaHome } from 'react-icons/fa'; 
// import './ProjectDetails.css';

// const ProjectDetails = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const { project } = location.state || {};

//   const [tasks, setTasks] = useState([]);

//   useEffect(() => {
//     const storedTasks = JSON.parse(localStorage.getItem(`tasks-${id}`)) || [];
//     setTasks(storedTasks);
//   }, [id]);

//   const statusMap = {
//     'Pending': 'To Do',
//     'In Progress': 'Doing',
//     'Completed': 'Done',
//   };

//   return (
//     <div className="project-details-page">
//       <div className="project-details-header">
//         <h2>{project?.title || 'Project Details'}</h2>

//         <div className="header-buttons">
       

//            <button
//             className="add-task-btn"
//             onClick={() => navigate(`/project/${id}/add-task`, { state: { project } })}
//           >
//             Add New Task
//           </button>

//           <button
//             className="home-btn"
//             onClick={() => navigate('/home')}
//             title="Go to Home"
//           >
//             <FaHome size={20} />
//           </button>

         
//         </div>
//       </div>

//       <table className="task-table">
//         <thead>
//           <tr>
//             <th></th>
//             <th>Task Name</th>
//             <th>Assignee</th>
//             <th>Due Date</th>
//             <th>Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {['Pending', 'In Progress', 'Completed'].map((statusKey) => {
//             const groupTitle = statusMap[statusKey];
//             const filtered = tasks.filter((t) => t.status === statusKey);

//             return (
//               <React.Fragment key={statusKey}>
//                 <tr className="section-header">
//                   <td colSpan="6">{groupTitle}</td>
//                 </tr>
//                 {filtered.length > 0 ? (
//                   filtered.map((task) => (
//                     <tr key={task.id}>
//                       <td></td>
//                       <td>
//                         <Link
//                           to={`/project/${id}/task/${task.id}`}
//                           state={{ task }}
//                           style={{ textDecoration: 'none',  cursor: 'pointer', color:'blue' }}
//                         >
//                           {task.title}
//                         </Link>
//                       </td>
//                       <td>👤 {task.assignee}</td>
//                       <td>{task.dueDate}</td>
//                       <td>
//                         <span className={`pill ${task.status.replace(/\s/g, '').toLowerCase()}`}>
//                           {task.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr className="no-task-row">
//                     <td colSpan="6">No tasks available</td>
//                   </tr>
//                 )}
//               </React.Fragment>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ProjectDetails;






// import React, { useEffect, useState } from 'react';
// import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
// import { FaHome } from 'react-icons/fa'; 
// import './ProjectDetails.css';

// const ProjectDetails = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const { project } = location.state || {};

//   const [tasks, setTasks] = useState([]);

  

//   useEffect(() => {
//     const storedTasks = JSON.parse(localStorage.getItem(`tasks-${id}`)) || [];
//     setTasks(storedTasks);
//   }, [id]);

//   const statusMap = {
//     'Pending': 'To Do',
//     'In Progress': 'Doing',
//     'Completed': 'Done',
//   };

//   return (
//     <div className="project-details-page">
//       <div className="project-details-header">
//         <h2>{project?.title || 'Project Details'}</h2>

//         <div className="header-buttons">
       

//            <button
//             className="add-task-btn"
//             onClick={() => navigate(`/project/${id}/add-task`, { state: { project } })}
//           >
//             Add New Task
//           </button>

//           <button
//             className="home-btn"
//             onClick={() => navigate('/home')}
//             title="Go to Home"
//           >
//             <FaHome size={20} />
//           </button>

         
//         </div>
//       </div>

//       <table className="task-table">
//         <thead>
//           <tr>
//             <th></th>
//             <th>Task Name</th>
//             <th>Assignee</th>
//             <th>Due Date</th>
//             <th>Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {['Pending', 'In Progress', 'Completed'].map((statusKey) => {
//             const groupTitle = statusMap[statusKey];
//             const filtered = tasks.filter((t) => t.status === statusKey);

//             const count = filtered.length; 

           
//             return (
//               <React.Fragment key={statusKey}>
//                 <tr className="section-header">
//                   <td colSpan="6">{groupTitle} ({count}) </td>
//                 </tr>
//                 {filtered.length > 0 ? (
//                   filtered.map((task) => (
//                     <tr key={task.id}>
//                       <td></td>
//                       <td>
//                         <Link
//                           to={`/project/${id}/task/${task.id}`}
//                           state={{ task }}
//                           style={{ textDecoration: 'none',  cursor: 'pointer', color:'blue' }}
//                         >
//                           {task.title}
//                         </Link>
//                       </td>
//                       <td>👤 {task.assignee}</td>
//                       <td>{task.dueDate}</td>
//                       <td>
//                         <span className={`pill ${task.status.replace(/\s/g, '').toLowerCase()}`}>
//                           {task.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr className="no-task-row">
//                     <td colSpan="6">No tasks available</td>
//                   </tr>
//                 )}
//               </React.Fragment>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ProjectDetails;


import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa'; 
import './ProjectDetails.css';

const ProjectDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { project } = location.state || {};

  const [tasks, setTasks] = useState([]);
  const [assigneeFilter, setAssigneeFilter] = useState([]); 
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem(`tasks-${id}`)) || [];
    setTasks(storedTasks);
  }, [id]);

  const statusMap = {
    'Pending': 'To Do',
    'In Progress': 'Doing',
    'Completed': 'Done',
  };


  const assignees = [...new Set(tasks.map(task => task.assignee))];


  const toggleAssignee = (assignee) => {
    setAssigneeFilter((prev) =>
      prev.includes(assignee)
        ? prev.filter(a => a !== assignee)
        : [...prev, assignee]
    );
    
  };

  
  const displayedAssignees = assignees.filter(a =>
    a.toLowerCase().includes(searchText.toLowerCase())
  );

  const filteredTasks =
    assigneeFilter.length === 0
      ? tasks
      : tasks.filter(task => assigneeFilter.includes(task.assignee));

  return (
    <div className="project-details-page">
      <div className="project-details-header">
        <h2>{project?.title || 'Project Details'}</h2>

        

        <div className="header-buttons">
           <div className="filter-container" style={{ margin: '10px 0', position: 'relative' }}>
        <button
          className="filter-dropdown-btn"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          Filter by Assignee ▼
        </button>
        
        {dropdownOpen && (
          <div
            className="filter-dropdown"
          >
           
            <input
              type="text"
              placeholder="Search assignee..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <div className="assignee-list">
            {displayedAssignees.map((assignee) => (
              <label key={assignee}>
                <input
                  type="checkbox"
                  checked={assigneeFilter.includes(assignee)}
                  onChange={() => toggleAssignee(assignee)}
                  
                />
                {assignee}
              </label>
            ))}</div>
            {displayedAssignees.length === 0 && <div>No assignee found</div>}
          </div>
        )}
      </div>
          <button
            className="add-task-btn"
            onClick={() => navigate(`/project/${id}/add-task`, { state: { project } })}
          >
            Add New Task
          </button>

          <button
            className="home-btn"
            onClick={() => navigate('/home')}
            title="Go to Home"
          >
            <FaHome size={20} />
          </button>
        </div>
      </div>

    

      <table className="task-table">
        <thead>
          <tr>
            <th></th>
            <th>Task Name</th>
            <th>Assignee</th>
            <th>Due Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {['Pending', 'In Progress', 'Completed'].map((statusKey) => {
            const groupTitle = statusMap[statusKey];
            const filtered = filteredTasks.filter((t) => t.status === statusKey);
            const count = filtered.length;

            return (
              <React.Fragment key={statusKey}>
                <tr className="section-header">
                  <td colSpan="6">{groupTitle} ({count})</td>
                </tr>
                {filtered.length > 0 ? (
                  filtered.map((task) => (
                    <tr key={task.id}>
                      <td></td>
                      <td>
                        <Link
                          to={`/project/${id}/task/${task.id}`}
                          state={{ task }}
                          style={{ textDecoration: 'none', cursor: 'pointer', color:'blue' }}
                        >
                          {task.title}
                        </Link>
                      </td>
                      <td>👤 {task.assignee}</td>
                      <td>{task.dueDate}</td>
                      <td>
                        <span className={`pill ${task.status.replace(/\s/g, '').toLowerCase()}`}>
                          {task.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr className="no-task-row">
                    <td colSpan="6">No tasks available</td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectDetails;
