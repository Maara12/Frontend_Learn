import React from "react";

class EmployeeDesignationState extends React.Component
{
    constructor(props)
    {
        super(props);

        this.state = {
            designation : "Junior Developer"
        }

        
    }

    handleDesignation = ()=>
    {
        this.setState(
        {
            designation : "Senior Developer"
        })
    }

    render()
    {
        return(
            <div>
                <h2>{this.state.designation}</h2>
                <button onClick={this.handleDesignation}>Promote</button>
            </div>
        )
    }
}

export default EmployeeDesignationState