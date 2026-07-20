import { useState } from "react";
import { addEmployee } from "../services/EmployeeService";

function AddEmployee({ loadEmployees }) {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: "",
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addEmployee(employee)
      .then(() => {
        alert("Employee Added Successfully!");

        setEmployee({
          name: "",
          email: "",
          phone: "",
          department: "",
          designation: "",
          salary: "",
          joiningDate: "",
        });

        loadEmployees();
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to Add Employee");
      });
  };

  return (
    <div className="container mt-4">

      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          type="text"
          name="name"
          placeholder="Name"
          value={employee.name}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="email"
          name="email"
          placeholder="Email"
          value={employee.email}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="text"
          name="phone"
          placeholder="Phone"
          value={employee.phone}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="text"
          name="department"
          placeholder="Department"
          value={employee.department}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="text"
          name="designation"
          placeholder="Designation"
          value={employee.designation}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="number"
          name="salary"
          placeholder="Salary"
          value={employee.salary}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="date"
          name="joiningDate"
          value={employee.joiningDate}
          onChange={handleChange}
        />

        <button className="btn btn-primary">
          Save Employee
        </button>

      </form>

    </div>
  );
}

export default AddEmployee;