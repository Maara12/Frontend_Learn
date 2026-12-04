import React from "react";

class EmployeePropj extends React.Component
{
    constructor(props)
    {
        super(props)
    }

    render(){
        return( 
            <div>
                <p>Name : {this.props.name}</p>
                <p>Role : {this.props.role}</p>
            </div>
        )
    }
}

export default EmployeePropj