import React from "react";

function EmployeeTable()
{
    const employees = [
        { id: 1, name: 'Arun', role: 'Frontend Developer', salary: 60000 },
        { id: 2, name: 'Priya', role: 'Backend Developer', salary: 75000 },
        { id: 3, name: 'Karthik', role: 'UI/UX Designer', salary: 55000 },
        { id: 4, name: 'Divya', role: 'DevOps Engineer', salary: 80000 },
    ];

    return(
        <div>
            <table>
                <thead>
                    <tr>
                        <th> ID </th>
                        <th> Name </th>
                        <th> Role </th>
                        <th> Salary </th>
                    </tr>
                </thead>
                <tbody>{employees.map((emp)=>
                    <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.name}</td>
                        <td>{emp.role}</td>
                        <td>{emp.salary}</td>
                    </tr>)}
                </tbody>
            </table>
        </div>
    )
}

export default EmployeeTable