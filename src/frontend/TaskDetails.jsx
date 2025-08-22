import React, { useState, useEffect } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import './TaskDetails.css';

const TaskDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id, taskId } = useParams();
  const { task: taskFromState } = location.state || {};

  const [task, setTask] = useState(taskFromState || null);
  const [editMode, setEditMode] = useState(false);

  
  useEffect(() => {
    if (!taskFromState) {
      const storedTasks = JSON.parse(localStorage.getItem(`tasks-${id}`)) || [];
      const foundTask = storedTasks.find((t) => String(t.id) === String(taskId));
      if (foundTask) {
        setTask(foundTask);
      }
    }
  }, [id, taskId, taskFromState]);

  const handleSave = () => {
    const storedTasks = JSON.parse(localStorage.getItem(`tasks-${id}`)) || [];
    const updatedTasks = storedTasks.map((t) =>
      String(t.id) === String(taskId) ? task : t
    );
    localStorage.setItem(`tasks-${id}`, JSON.stringify(updatedTasks));
    setEditMode(false);
  };

 
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      const storedTasks = JSON.parse(localStorage.getItem(`tasks-${id}`)) || [];
      const filtered = storedTasks.filter((t) => String(t.id) !== String(taskId));
      localStorage.setItem(`tasks-${id}`, JSON.stringify(filtered));
      navigate(`/project/${id}`);
    }
  };

  if (!task) {
    return <p>Loading task details...</p>;
  }

  return (
    <div className="task-details-page">
      <h2>Task Details</h2>

      {editMode ? (
        <>
          <label className='edit'>
            Task Name:
            <input
              type="text"
              value={task.title}
              onChange={(e) => setTask({ ...task, title: e.target.value })}
            />
          </label >
          <label className='edit'>
            Description:
            <textarea
              value={task.description}
              onChange={(e) => setTask({ ...task, description: e.target.value })}
            />
          </label>
          <label className='edit'>
            Assignee:
            <input
              type="text"
              value={task.assignee}
              onChange={(e) => setTask({ ...task, assignee: e.target.value })}
            />
          </label>
          <label className='edit'>
            Due Date:
            <input
              type="date"
              value={task.dueDate}
              onChange={(e) => setTask({ ...task, dueDate: e.target.value })}
            />
          </label>
          <label className='edit'>
            Status:
            <select
              value={task.status}
              onChange={(e) => setTask({ ...task, status: e.target.value })}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </label>

          <div className="task-details-actions">
            <button onClick={handleSave}>Save</button>
            <button onClick={() => setEditMode(false)}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <div className="task-info">
            <div className="label">Task Name :</div>
            <div className="value" style={{ fontStyle: 'italic' }}>{task.title}</div>

            <div className="label">Assignee :</div>
            <div className="value" style={{ fontStyle: 'italic' }}>{task.assignee}</div>

            <div className="label">Due Date :</div>
            <div className="value" style={{ fontStyle: 'italic' }}>{task.dueDate}</div>

            <div className="label">Status :</div>
            <div className="value" style={{ fontStyle: 'italic' }}>{task.status}</div>

            <div className="description">
              Description :
              <div className="description-box">
                {task.description || "No description provided"}
              </div>
            </div>
          </div>

          <div className="task-details-actions">
            <button onClick={() => setEditMode(true)}>Edit</button>
            <button onClick={handleDelete} className="delete-btn">Delete</button>
            <button onClick={() => navigate(-1)}>Back</button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskDetails;
