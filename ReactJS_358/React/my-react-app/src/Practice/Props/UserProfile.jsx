import React from "react";

function UserProfile(props)
{
    return(
        <div>
            <h2>USER PROFILE</h2>
            <p>Name : {props.name}</p>
            <p>Age : {props.age}</p>
            <p>City : {props.city}</p>
        </div>
    )
}

export default UserProfile