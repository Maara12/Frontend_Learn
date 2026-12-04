import React from 'react';

function User(props)
{
    return(
        <div>
            <h2>USER</h2>
            <p>Hello {props.name} !</p>
        </div>
    )
}

export default User