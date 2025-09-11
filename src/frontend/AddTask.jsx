// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import './AddTask.css';

// const AddTask = () => {
//   const { id: projectId } = useParams();
//   const navigate = useNavigate();

//   const [taskName, setTaskName] = useState('');
//   const [assignee, setAssignee] = useState('');
//   const [dueDate, setDueDate] = useState('');
//   const [status, setStatus] = useState('');
//   const [description, setDescription] = useState('');
//   const [users, setUsers] = useState([]);
//   const [loadingUsers, setLoadingUsers] = useState(true);
//   const [error, setError] = useState(null);

//   const token = localStorage.getItem('token');

//   useEffect(() => {
//   const token = localStorage.getItem('token'); 

//   fetch('http://localhost:5175/users', {
//     headers: {
//       'Authorization': `Bearer ${token}`,
//     },
//   })
//     .then((res) => {
//       if (!res.ok) throw new Error('Unauthorized or fetch failed');
//       return res.json();
//     })
//     .then((data) => setUsers(data))
//     .catch((err) => console.error('Error fetching users:', err));
// }, []);

//   const handleSave = () => {
//     if (!taskName.trim()) {
//       alert('Task Name cannot be empty');
//       return;
//     }

//     const statusMap = {
//       'To Do': 'Pending',
//       'Doing': 'In Progress',
//       'Done': 'Completed',
//     };

//     const newTask = {
//       id: Date.now(),
//       title: taskName,
//       description,
//       assignee,
//       dueDate,
//       status: statusMap[status] || 'Pending',
//     };

//     const storedTasks = JSON.parse(localStorage.getItem(`tasks-${projectId}`)) || [];
//     const updatedTasks = [...storedTasks, newTask];
//     localStorage.setItem(`tasks-${projectId}`, JSON.stringify(updatedTasks));

//     navigate(`/project/${projectId}`);
//   };

//   const handleCancel = () => {
//     navigate(`/project/${projectId}`);
//   };



//   return (
//     <div className="add-task-container">
//       <h2>Add New Task</h2>

//       <div className="form-group">
//         <label>Task Name:</label>
//         <input
//           type="text"
//           value={taskName}
//           onChange={(e) => setTaskName(e.target.value)}
//           placeholder="Task Title"
//         />
//       </div>

//       <div className="form-group">
//         <label>Description:</label>
//         <textarea
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           placeholder="Enter task description"
//           style={{
//             width: '100%',
//             height: '60px',
//             fontSize: '18px',
//             border: '1px solid lightgrey',
//             borderRadius: '8px',
//           }}
//         />
//       </div>
// <div className="form-group">
//   <label>Assignee:</label>
//   <select
//   value={assignee}
//   onChange={(e) => setAssignee(e.target.value)}
// >
//   <option value="">Select Assignee</option>
//   {users.map((user) => (
//     <option key={user._id} value={user.name}>
//       {user.name}
//     </option>
//   ))}
// </select>

// </div>


//       <div className="form-group">
//         <label>Due Date:</label>
//         <input
//           type="date"
//           value={dueDate}
//           onChange={(e) => setDueDate(e.target.value)}
//           style={{ color: 'black' }}
//         />
//       </div>

//       <div className="form-group">
//         <label>Status:</label>
//         <select
//           value={status}
//           onChange={(e) => setStatus(e.target.value)}
//           style={{ color: 'black' }}
//         >
//           <option value="">Select Status</option>
//           <option value="To Do">Pending</option>
//           <option value="Doing">In Progress</option>
//           <option value="Done">Done</option>
//         </select>
//       </div>

//       <button onClick={handleSave} className="btn">Save Task</button>
//       <button onClick={handleCancel} className="btn">Cancel</button>
//     </div>
//   );
// };

// export default AddTask;



import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './AddTask.css';

const AddTask = () => {
  const { id: projectId } = useParams();
  const navigate = useNavigate();

  const [taskName, setTaskName] = useState('');
  const [assignee, setAssignee] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('');
  const [description, setDescription] = useState('');
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem('token');


  useEffect(() => {
    fetch('https://projecttracker-1-e0dl.onrender.com/users', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch users or unauthorized');
        return res.json();
      })
      .then(data => setUsers(data))
      .catch(err => setError(err.message))
      .finally(() => setLoadingUsers(false));
  }, [token]);

  const handleSave = () => {
    if (!taskName.trim()) {
      alert('Task Name cannot be empty');
      return;
    }

    const statusMap = {
      'To Do': 'Pending',
      'Doing': 'In Progress',
      'Done': 'Completed',
    };

    const newTask = {
      id: Date.now(),
      title: taskName,
      description,
      assignee,
      dueDate,
      status: statusMap[status] || 'Pending',
    };

    const storedTasks = JSON.parse(localStorage.getItem(`tasks-${projectId}`)) || [];
    const updatedTasks = [...storedTasks, newTask];
    localStorage.setItem(`tasks-${projectId}`, JSON.stringify(updatedTasks));

    navigate(`/project/${projectId}`);
  };

  const handleCancel = () => navigate(`/project/${projectId}`);

  return (
    <div className="add-task-container">
      <h2>Add New Task</h2>

      <div className="form-group">
        <label>Task Name:</label>
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Task Title"
        />
      </div>

      <div className="form-group">
        <label>Description:</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description"
          style={{
            width: '100%',
            height: '60px',
            fontSize: '18px',
            border: '1px solid lightgrey',
            borderRadius: '8px',
          }}
        />
      </div>

      <div className="form-group">
        <label>Assignee:</label>
        {loadingUsers ? (
          <p>Loading users...</p>
        ) : error ? (
          <p style={{ color: 'red' }}>{error}</p>
        ) : (
          <select value={assignee} onChange={(e) => setAssignee(e.target.value)}>
            <option value="">Select Assignee</option>
            {users.map(user => (
              <option key={user._id} value={user.name}>{user.name}</option>
            ))}
          </select>
        )}
      </div>

      <div className="form-group">
        <label>Due Date:</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ color: 'black' }}
        />
      </div>

      <div className="form-group">
        <label>Status:</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ color: 'black' }}>
          <option value="">Select Status</option>
          <option value="To Do">Pending</option>
          <option value="Doing">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>

      <button onClick={handleSave} className="btn">Save Task</button>
      <button onClick={handleCancel} className="btn">Cancel</button>
    </div>
  );
};

export default AddTask;
