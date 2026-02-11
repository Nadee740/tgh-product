import { useState, useContext, useEffect } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../styles/AdminDashboard.css';

// --- Types ---
interface Student {
  _id: string;
  name: string;
  email: string;
  department: string;
}

interface Task {
  _id: string;
  title: string;
  description: string;
  status: 'pending' | 'overdue' | 'completed';
  dueTime: string;
}

const AdminDashboard = () => {
  // @ts-ignore
  const { logout } = useContext(AuthContext);

  // --- State ---
  // Forms
  const [studentForm, setStudentForm] = useState({ name: '', email: '', password: '', department: '' });
  const [taskForm, setTaskForm] = useState({ studentId: '', title: '', description: '', dueTime: '' });
  
  // Data
  const [studentsList, setStudentsList] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentTasks, setStudentTasks] = useState<Task[]>([]);
  
  // UI State
  const [isLoading, setIsLoading] = useState(true); // Initial page load
  const [isTasksLoading, setIsTasksLoading] = useState(false); // Fetching tasks for specific student

  // --- Effects ---
  useEffect(() => {
    fetchStudents();
  }, []);

  // --- API Actions ---
  const fetchStudents = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/admin/get-all-students');
      setStudentsList(res.data.students);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStudentClick = async (student: Student) => {
    setSelectedStudent(student);
    setIsTasksLoading(true);
    setStudentTasks([]); // Clear previous tasks immediately
    try {
      const res = await api.get(`/admin/get-student-tasks/${student._id}`);
      setStudentTasks(res.data.tasks);
    } catch (error) {
      console.error("Error fetching tasks", error);
    } finally {
      setIsTasksLoading(false);
    }
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/add-student', studentForm);
      alert('Student Added Successfully!');
      setStudentForm({ name: '', email: '', password: '', department: '' });
      fetchStudents(); // Refresh list
    } catch (error) {
      alert('Error adding student');
    }
  };

  const handleAssignTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/assign-task', taskForm);
      alert('Task Assigned Successfully!');
      setTaskForm({ studentId: '', title: '', description: '', dueTime: '' });
      // If the currently selected student is the one we just assigned a task to, refresh their tasks
      if (selectedStudent && selectedStudent._id === taskForm.studentId) {
        handleStudentClick(selectedStudent);
      }
    } catch (error) {
      alert('Error assigning task');
    }
  };

  // --- Helper for formatting date ---
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="admin-container">
      <header className="dashboard-header">
        <div className="header-title">
          <h1>Admin Portal</h1>
          <p>Manage students and assignments</p>
        </div>
        <button onClick={logout} className="logout-btn">Logout</button>
      </header>

      {/* TOP SECTION: FORMS */}
      <div className="forms-grid">
        <div className="card form-card">
          <div className="card-header">
            <h3>Add New Student</h3>
          </div>
          <form onSubmit={handleAddStudent}>
            <div className="form-group">
              <input placeholder="Name" value={studentForm.name} onChange={e => setStudentForm({...studentForm, name: e.target.value})} required />
              <input placeholder="Email" type="email" value={studentForm.email} onChange={e => setStudentForm({...studentForm, email: e.target.value})} required />
            </div>
            <div className="form-group">
              <input placeholder="Department" value={studentForm.department} onChange={e => setStudentForm({...studentForm, department: e.target.value})} required />
              <input placeholder="Password" type="password" value={studentForm.password} onChange={e => setStudentForm({...studentForm, password: e.target.value})} required />
            </div>
            <button type="submit" className="primary-btn">Create Student</button>
          </form>
        </div>

        <div className="card form-card">
          <div className="card-header">
            <h3>Assign Task</h3>
          </div>
          <form onSubmit={handleAssignTask}>
            <select 
              value={taskForm.studentId} 
              onChange={e => setTaskForm({...taskForm, studentId: e.target.value})} 
              required
              className="student-select"
            >
              <option value="">-- Select Student --</option>
              {studentsList.map((s) => (
                <option key={s._id} value={s._id}>{s.name} ({s.department})</option>
              ))}
            </select>
            <input placeholder="Task Title" value={taskForm.title} onChange={e => setTaskForm({...taskForm, title: e.target.value})} required />
            <input placeholder="Description" value={taskForm.description} onChange={e => setTaskForm({...taskForm, description: e.target.value})} required />
            <label className="input-label">Due Date & Time</label>
            <input type="datetime-local" value={taskForm.dueTime} onChange={e => setTaskForm({...taskForm, dueTime: e.target.value})} required />
            <button type="submit" className="primary-btn">Assign Task</button>
          </form>
        </div>
      </div>

      <hr className="divider" />

      {/* BOTTOM SECTION: MASTER-DETAIL VIEW */}
      <div className="data-section">
        
        {/* LEFT: STUDENT LIST */}
        <div className="list-panel">
          <h3>All Students ({studentsList.length})</h3>
          {isLoading ? (
            <div className="loader-container"><div className="loader"></div></div>
          ) : (
            <div className="student-list">
              {studentsList.map(student => (
                <div 
                  key={student._id} 
                  className={`student-item ${selectedStudent?._id === student._id ? 'active' : ''}`}
                  onClick={() => handleStudentClick(student)}
                >
                  <div className="student-avatar">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="student-info">
                    <span className="student-name">{student.name}</span>
                    <span className="student-email">{student.email}</span>
                  </div>
                  <div className="chevron">›</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: TASK DETAILS */}
        <div className="details-panel">
          {selectedStudent ? (
            <>
              <div className="details-header">
                <h3>Tasks for {selectedStudent.name}</h3>
                <span className="badge-count">{studentTasks.length} Tasks</span>
              </div>
              
              {isTasksLoading ? (
                 <div className="loader-container"><div className="loader"></div></div>
              ) : studentTasks.length > 0 ? (
                <div className="tasks-grid">
                  {studentTasks.map(task => (
                    <div key={task._id} className={`task-card-mini ${task.status}`}>
                      <div className="task-mini-header">
                        <h4>{task.title}</h4>
                        <span className={`status-pill ${task.status}`}>{task.status}</span>
                      </div>
                      <p className="task-desc">{task.description}</p>
                      <p className="task-due">📅 {formatDate(task.dueTime)}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>No tasks assigned to this student yet.</p>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state-large">
              <p>👈 Select a student from the list to view their tasks.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;