import { useEffect, useState } from "react";
import "./App.css";

import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";

import { getEmployees } from "./services/EmployeeService";

function App() {

  const [employees, setEmployees] = useState([]);

  const loadEmployees = () => {
    getEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div>

      <h1 className="text-center mt-3">
        Employee Management System
      </h1>

      <AddEmployee loadEmployees={loadEmployees} />

      <EmployeeList employees={employees} />

    </div>
  );
}

export default App;