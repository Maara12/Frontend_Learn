import React from "react";

class ToggleMessage extends React.Component
{
    constructor(props)
    {
        super(props);

        this.state = {
            message : "Hello"
        };
    }

    handleToggleMessage = () => 
    {
        this.setState({
            message : "Welcome to React"
        })
    }

    render()
    {
        return(
            <div>
                <h2>Message : {this.state.message}</h2>
                <button onClick={this.handleToggleMessage}>Toggle</button>
            </div>
        )
    }
}

export default ToggleMessage