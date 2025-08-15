import { useState } from 'react';
import './StudentManagement.css';

function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    marks1: '',
    marks2: '',
    marks3: '',
    marks4: '',
    marks5: ''
  });
  const [editingIndex, setEditingIndex] = useState(-1);
  const [searchName, setSearchName] = useState('');
  const [filterDivision, setFilterDivision] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [errors, setErrors] = useState({});

  // Calculate percentage and division
  const calculateResults = (marks1, marks2, marks3, marks4, marks5) => {
    const total = parseInt(marks1) + parseInt(marks2) + parseInt(marks3) + parseInt(marks4) + parseInt(marks5);
    const percentage = (total / 5).toFixed(1);
    
    let division = '';
    if (percentage >= 80) {
      division = 'First Division';
    } else if (percentage >= 60) {
      division = 'Second Division';
    } else if (percentage >= 40) {
      division = 'Third Division';
    } else {
      division = 'Fail';
    }
    
    return { percentage, division };
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.age || formData.age < 1 || formData.age > 100) {
      newErrors.age = 'Age must be between 1 and 100';
    }
    
    const marks = [formData.marks1, formData.marks2, formData.marks3, formData.marks4, formData.marks5];
    marks.forEach((mark, index) => {
      if (!mark || mark < 0 || mark > 100) {
        newErrors[`marks${index + 1}`] = `Marks ${index + 1} must be between 0 and 100`;
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    const { percentage, division } = calculateResults(
      formData.marks1, formData.marks2, formData.marks3, formData.marks4, formData.marks5
    );
    
    const studentData = {
      ...formData,
      percentage,
      division,
      id: Date.now()
    };
    
    if (editingIndex >= 0) {
      // Update existing student
      const updatedStudents = [...students];
      updatedStudents[editingIndex] = studentData;
      setStudents(updatedStudents);
      setEditingIndex(-1);
      showMessage('Student updated successfully!');
    } else {
      // Add new student
      setStudents(prev => [...prev, studentData]);
      showMessage('Student added successfully!');
    }
    
    // Reset form
    setFormData({
      name: '',
      age: '',
      marks1: '',
      marks2: '',
      marks3: '',
      marks4: '',
      marks5: ''
    });
  };

  // Handle edit
  const handleEdit = (index) => {
    const student = students[index];
    setFormData({
      name: student.name,
      age: student.age,
      marks1: student.marks1,
      marks2: student.marks2,
      marks3: student.marks3,
      marks4: student.marks4,
      marks5: student.marks5
    });
    setEditingIndex(index);
  };

  // Handle delete
  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      const updatedStudents = students.filter((_, i) => i !== index);
      setStudents(updatedStudents);
      showMessage('Student deleted successfully!');
    }
  };

  // Show modal message
  const showMessage = (message) => {
    setModalMessage(message);
    setShowModal(true);
    setTimeout(() => setShowModal(false), 3000);
  };

  // Filter students based on search and division
  const filteredStudents = students.filter(student => {
    const matchesName = student.name.toLowerCase().includes(searchName.toLowerCase());
    const matchesDivision = filterDivision === '' || student.division === filterDivision;
    return matchesName && matchesDivision;
  });

  // Get unique divisions for filter dropdown
  const divisions = [...new Set(students.map(student => student.division))];

  return (
    <div className="student-management">
      <h1>Student Data Entry and Display System</h1>
      
      <div className="container">
        {/* Form Section */}
        <div className="form-section">
          <h2>Enter Student Record:</h2>
          <form onSubmit={handleSubmit} className="student-form">
            <div className="form-group">
              <label htmlFor="name">Student Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="age">Student Age:</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                className={errors.age ? 'error' : ''}
              />
              {errors.age && <span className="error-message">{errors.age}</span>}
            </div>

            <div className="marks-section">
              <h3>Marks (out of 100):</h3>
              {[1, 2, 3, 4, 5].map(num => (
                <div key={num} className="form-group">
                  <label htmlFor={`marks${num}`}>Marks {num}:</label>
                  <input
                    type="number"
                    id={`marks${num}`}
                    name={`marks${num}`}
                    value={formData[`marks${num}`]}
                    onChange={handleInputChange}
                    className={errors[`marks${num}`] ? 'error' : ''}
                  />
                  {errors[`marks${num}`] && <span className="error-message">{errors[`marks${num}`]}</span>}
                </div>
              ))}
            </div>

            <button type="submit" className="submit-btn">
              {editingIndex >= 0 ? 'Update Student' : 'Add Student'}
            </button>
            
            {editingIndex >= 0 && (
              <button 
                type="button" 
                onClick={() => {
                  setEditingIndex(-1);
                  setFormData({
                    name: '',
                    age: '',
                    marks1: '',
                    marks2: '',
                    marks3: '',
                    marks4: '',
                    marks5: ''
                  });
                }}
                className="cancel-btn"
              >
                Cancel Edit
              </button>
            )}
          </form>
        </div>

        {/* Table Section */}
        <div className="table-section">
          <div className="filters">
            <div className="search-filter">
              <label htmlFor="search">Search by Name:</label>
              <input
                type="text"
                id="search"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                placeholder="Enter student name..."
              />
            </div>
            
            <div className="division-filter">
              <label htmlFor="division">Filter by Division:</label>
              <select
                id="division"
                value={filterDivision}
                onChange={(e) => setFilterDivision(e.target.value)}
              >
                <option value="">All Divisions</option>
                {divisions.map(division => (
                  <option key={division} value={division}>{division}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="table-container">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>M1</th>
                  <th>M2</th>
                  <th>M3</th>
                  <th>M4</th>
                  <th>M5</th>
                  <th>Percentage</th>
                  <th>Division</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="no-data">No students found</td>
                  </tr>
                ) : (
                  filteredStudents.map((student, index) => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.age}</td>
                      <td>{student.marks1}</td>
                      <td>{student.marks2}</td>
                      <td>{student.marks3}</td>
                      <td>{student.marks4}</td>
                      <td>{student.marks5}</td>
                      <td>{student.percentage}%</td>
                      <td className={`division-${student.division.toLowerCase().replace(' ', '-')}`}>
                        {student.division}
                      </td>
                      <td className="actions">
                        <button 
                          onClick={() => handleEdit(index)}
                          className="edit-btn"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(index)}
                          className="delete-btn"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <p>{modalMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentManagement;



//Handdle Radio button and dropdown;

