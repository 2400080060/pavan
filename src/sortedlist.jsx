import React, { useState } from "react";

function SortableTable() {
  const [employees, setEmployees] = useState([
    { name: "Alice", department: "HR", salary: 50000 },
    { name: "Bob", department: "IT", salary: 65000 },
    { name: "Charlie", department: "Finance", salary: 60000 },
    { name: "Diana", department: "Marketing", salary: 55000 },
  ]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const sortData = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sortedData = [...employees].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setSortConfig({ key, direction });
    setEmployees(sortedData);
  };

  return (
    <div style={{ margin: "40px" }}>
      <h2 style={{ textAlign: "center" }}>Employee Details</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th onClick={() => sortData("name")}>Name</th>
            <th onClick={() => sortData("department")}>Department</th>
            <th onClick={() => sortData("salary")}>Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, index) => (
            <tr key={index} style={index % 2 === 0 ? evenRow : oddRow}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>${emp.salary.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


const tableStyle = {
  borderCollapse: "collapse",
  width: "70%",
  margin: "auto",
  cursor: "pointer",
};

const evenRow = {
  backgroundColor: "#f2f2f2",
};

const oddRow = {
  backgroundColor: "#ffffff",
};

const cellStyle = {
  border: "1px solid #ddd",
  padding: "8px",
};


const styles = `
table, th, td {
  border: 1px solid #ddd;
  text-align: left;
  padding: 8px;
}
th {
  background-color: #4CAF50;
  color: white;
}
tr:hover {
  background-color: #ddd;
}
`;
document.head.insertAdjacentHTML("beforeend", `<style>${styles}</style>`);

export default SortableTable;
