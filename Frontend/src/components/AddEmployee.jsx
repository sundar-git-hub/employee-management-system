import { useState } from "react";
import { addEmployee } from "../services/EmployeeService";
import { toast } from "react-toastify";

function AddEmployee() {
  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    salary: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    let newErrors = {};

    if (!employee.firstName.trim()) {
      newErrors.firstName = "First Name is required";
    }

    if (!employee.lastName.trim()) {
      newErrors.lastName = "Last Name is required";
    }

    if (!employee.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
        employee.email
      )
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!employee.department.trim()) {
      newErrors.department = "Department is required";
    }

    if (!employee.salary || employee.salary <= 0) {
      newErrors.salary =
        "Salary must be greater than 0";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const saveEmployee = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    addEmployee(employee)
      .then(() => {
        toast.success(
          "Employee Added Successfully!"
        );

        setEmployee({
          firstName: "",
          lastName: "",
          email: "",
          department: "",
          salary: "",
        });

        setErrors({});
      })
      .catch((error) => {
        console.error(error);

        toast.error(
          "Failed to Add Employee"
        );
      });
  };

  return (
    <div className="glass-card">

      <h2 className="employee-title">
        Employee Directory
      </h2>

      <form onSubmit={saveEmployee}>

        <div className="form-row">

          <div className="input-group">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={employee.firstName}
              onChange={handleChange}
            />
            {errors.firstName && (
              <p className="error-text">
                {errors.firstName}
              </p>
            )}
          </div>

          <div className="input-group">
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={employee.lastName}
              onChange={handleChange}
            />
            {errors.lastName && (
              <p className="error-text">
                {errors.lastName}
              </p>
            )}
          </div>

        </div>

        <div className="input-group">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={employee.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="error-text">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-row">

          <div className="input-group">
            <input
              type="text"
              name="department"
              placeholder="Department"
              value={employee.department}
              onChange={handleChange}
            />
            {errors.department && (
              <p className="error-text">
                {errors.department}
              </p>
            )}
          </div>

          <div className="input-group">
            <input
              type="number"
              name="salary"
              placeholder="Salary"
              value={employee.salary}
              onChange={handleChange}
            />
            {errors.salary && (
              <p className="error-text">
                {errors.salary}
              </p>
            )}
          </div>

        </div>

        <button
          className="save-btn"
          type="submit"
        >
          Add Employee
        </button>

      </form>

    </div>
  );
}

export default AddEmployee;