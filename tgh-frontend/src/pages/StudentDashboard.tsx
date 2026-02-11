import { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../styles/StudentDashboard.css';

interface Task {
  _id: string;
  title: string;
  description: string;
  dueTime: string;
  status: 'pending' | 'overdue' | 'completed';
}

const StudentDashboard = () => {
  // @ts-ignore
  const { logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setIsLoading(true);
    try {
      // Updated endpoint to match our backend structure
      const res = await api.get('/tasks/my-tasks');
      
      // Sort tasks: Pending/Overdue first, then Completed. Within that, sort by date.
      const sortedTasks = res.data.sort((a: Task, b: Task) => {
        if (a.status === 'completed' && b.status !== 'completed') return 1;
        if (a.status !== 'completed' && b.status === 'completed') return -1;
        return new Date(a.dueTime).getTime() - new Date(b.dueTime).getTime();
      });

      setTasks(sortedTasks);
    } catch (error) {
      console.error('Error fetching tasks', error);
    } finally {
      setIsLoading(false);
    }
  };

  const markCompleted = async (taskId: string) => {
    try {
      await api.patch(`/tasks/update/${taskId}`, { status: 'completed' });
      fetchTasks(); 
    } catch (error) {
      alert('Error updating task');
      fetchTasks(); // Revert on error
    }
  };

  // Helper stats
  const pendingCount = tasks.filter(t => t.status !== 'completed').length;
  const completedCount = tasks.filter(t => t.status === 'completed').length;

  return (
    <div className="student-container">
      {/* HEADER */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Student Portal</h1>
          <p>Welcome back, here is your agenda.</p>
        </div>
        <button onClick={logout} className="logout-btn">Logout</button>
      </header>

      {/* STATS BAR */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-value">{tasks.length}</span>
          <span className="stat-label">Total Tasks</span>
        </div>
        <div className="stat-item highlight">
          <span className="stat-value">{pendingCount}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-item success">
          <span className="stat-value">{completedCount}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      {/* TASK CONTENT */}
      <div className="content-area">
        <h2 className="section-title">Your Assignments</h2>

        {isLoading ? (
          <div className="loader-container">
            <div className="loader"></div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎉</div>
            <h3>All caught up!</h3>
            <p>No tasks assigned to you at the moment.</p>
          </div>
        ) : (
          <div className="task-grid">
            {tasks.map(task => (
              <div key={task._id} className={`task-card ${task.status}`}>
                <div className="card-top">
                  <span className={`status-badge ${task.status}`}>
                    {task.status}
                  </span>
                  <span className="due-date">
                    Due: {new Date(task.dueTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                
                <h3 className="task-title">{task.title}</h3>
                <p className="task-desc">{task.description}</p>
                
                <div className="card-footer">
                  <span className="time-remaining">
                    {new Date(task.dueTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                  
                  {task.status !== 'completed' ? (
                    <button 
                      className="complete-btn"
                      onClick={() => markCompleted(task._id)}
                    >
                      Mark Done ✓
                    </button>
                  ) : (
                    <span className="completed-text">Completed</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;