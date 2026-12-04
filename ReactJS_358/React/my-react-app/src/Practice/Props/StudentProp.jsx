import React from "react";

function StudentProp(prop)
{
    return(
        <div>
            <h2>Student Details</h2>
            <p>Name : {prop.name}</p>
            <p>Age : {prop.age}</p>
            <p>City : {prop.city}</p>
        </div>
    )
}

export default StudentProp