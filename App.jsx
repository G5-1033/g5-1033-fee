
import { useState } from 'react';
import './App.css';

const initialStudents = [
  { id: 305, section: 'G5', name: 'S Kour', marks: 100 },
  { id: 405, section: 'G5', name: 'K Gupta', marks: 100 },
  { id: 1210, section: 'G5', name: 'Sneha', marks: 100 },
  { id: 983, section: 'G5', name: 'Harmanpreet Kour', marks: 100 },
  { id: 127, section: 'G11', name: 'Deoka', marks: 91 },
  { id: 218, section: 'G11', name: 'Aman', marks: 88 },
  { id: 312, section: 'G6', name: 'Rahul', marks: 95 },
  { id: 420, section: 'G6', name: 'Priya', marks: 89 },
  { id: 510, section: 'G7', name: 'Simran', marks: 96 },
  { id: 620, section: 'G7', name: 'Arjun', marks: 85 }
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [sortOrder, setSortOrder] = useState('asc');

  const [formData, setFormData] = useState({
    id: '',
    section: '',
    name: '',
    marks: ''
  });

  const studentsPerPage = 5;

  // Search and sort students
  const filteredStudents = students
    .filter((student) => {
      const value = search.toLowerCase();

      return (
        student.name.toLowerCase().includes(value) ||
        student.section.toLowerCase().includes(value) ||
        String(student.id).includes(value) ||
        String(student.marks).includes(value)
      );
    })
    .sort((a, b) => {
      return sortOrder === 'asc'
        ? a.marks - b.marks
        : b.marks - a.marks;
    });

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / studentsPerPage)
  );

  const startIndex = (currentPage - 1) * studentsPerPage;

  const currentStudents = filteredStudents.slice(
    startIndex,
    startIndex + studentsPerPage
  );

  // Open add form
  const handleAdd = () => {
    setEditId(null);

    setFormData({
      id: '',
      section: '',
      name: '',
      marks: ''
    });

    setShowForm(true);
  };

  // Open edit form
  const handleEdit = (student) => {
    setEditId(student.id);

    setFormData({
      id: student.id,
      section: student.section,
      name: student.name,
      marks: student.marks
    });

    setShowForm(true);
  };

  // Handle input changes
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  // Save student
  const handleSubmit = (event) => {
    event.preventDefault();

    const newStudent = {
      id: Number(formData.id),
      section: formData.section.trim(),
      name: formData.name.trim(),
      marks: Number(formData.marks)
    };

    if (
      !newStudent.id ||
      !newStudent.section ||
      !newStudent.name ||
      formData.marks === '' ||
      newStudent.marks < 0 ||
      newStudent.marks > 100
    ) {
      alert('Please enter valid student details. Marks must be between 0 and 100.');
      return;
    }

    // Check duplicate ID
    const duplicate = students.some(
      (student) =>
        student.id === newStudent.id &&
        student.id !== editId
    );

    if (duplicate) {
      alert('Student ID already exists.');
      return;
    }

    if (editId !== null) {
      setStudents((previous) =>
        previous.map((student) =>
          student.id === editId ? newStudent : student
        )
      );
    } else {
      setStudents((previous) => [...previous, newStudent]);
    }

    setCurrentPage(1);
    setShowForm(false);
  };

  // Delete student
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      const updatedStudents = students.filter(
        (student) => student.id !== id
      );

      setStudents(updatedStudents);

      const remainingCount = updatedStudents.filter((student) => {
        const value = search.toLowerCase();

        return (
          student.name.toLowerCase().includes(value) ||
          student.section.toLowerCase().includes(value) ||
          String(student.id).includes(value) ||
          String(student.marks).includes(value)
        );
      }).length;

      const remainingPages = Math.max(
        1,
        Math.ceil(remainingCount / studentsPerPage)
      );

      setCurrentPage((page) => Math.min(page, remainingPages));
    }
  };

  // Logout
  const handleLogout = () => {
    const confirmLogout = window.confirm(
      'Are you sure you want to logout?'
    );

    if (confirmLogout) {
      localStorage.removeItem('isLoggedIn');
      window.location.href = '/login';
    }
  };

  return (
    <div className="app-container">

      {/* Navbar */}
      <nav className="navbar">

        <div className="logo">LOGO</div>

        <div className="admin-section">
          <span>Admin</span>

          <div className="admin-icon">A</div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

      </nav>

      {/* Main Content */}
      <main className="main-content">

        <div className="content-wrapper">

          {/* Heading and Search */}
          <div className="heading-section">

            <h2>Student Examination Results</h2>

            <div className="toolbar">

              <input
                type="text"
                className="search-input"
                placeholder="Search students..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
              />

              <button
                className="add-button"
                onClick={handleAdd}
              >
                Add Record
              </button>

            </div>

          </div>

          {/* Student Table */}
          <div className="table-container">

            <table className="student-table">

              <thead>
                <tr>
                  <th>#</th>
                  <th>Section</th>
                  <th>ID</th>
                  <th>Name</th>

                  <th>
                    Marks

                    <button
                      className="sort-button"
                      title={
                        sortOrder === 'asc'
                          ? 'Sort marks from highest to lowest'
                          : 'Sort marks from lowest to highest'
                      }
                      onClick={() =>
                        setSortOrder(
                          sortOrder === 'asc' ? 'desc' : 'asc'
                        )
                      }
                    >
                      {sortOrder === 'asc' ? '↑' : '↓'}
                    </button>
                  </th>

                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {currentStudents.length > 0 ? (

                  currentStudents.map((student, index) => (

                    <tr key={student.id}>

                      <td>{startIndex + index + 1}</td>

                      <td>{student.section}</td>

                      <td>{student.id}</td>

                      <td>{student.name}</td>

                      <td>{student.marks}</td>

                      <td>
                        <div className="action-buttons">

                          <button
                            className="edit-button"
                            onClick={() => handleEdit(student)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => handleDelete(student.id)}
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="6" className="no-records">
                      No student records found.
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

            {/* Pagination */}
            <div className="pagination">

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                disabled={currentPage === 1}
              >
                Prev
              </button>

              <button
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={currentPage === totalPages}
              >
                Next
              </button>

            </div>

          </div>

        </div>

      </main>

      {/* Add / Edit Modal */}
      {showForm && (

        <div className="modal-overlay">

          <div className="modal">

            <h2>
              {editId !== null
                ? 'Edit Student'
                : 'Add Student Record'}
            </h2>

            <form onSubmit={handleSubmit}>

              <label>Student ID</label>

              <input
                type="number"
                name="id"
                value={formData.id}
                onChange={handleChange}
                required
              />

              <label>Section</label>

              <input
                type="text"
                name="section"
                value={formData.section}
                onChange={handleChange}
                placeholder="Example: G5"
                required
              />

              <label>Student Name</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Marks</label>

              <input
                type="number"
                name="marks"
                value={formData.marks}
                onChange={handleChange}
                min="0"
                max="100"
                required
              />

              <div className="modal-actions">

                <button
                  type="submit"
                  className="save-button"
                >
                  Save
                </button>

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;

