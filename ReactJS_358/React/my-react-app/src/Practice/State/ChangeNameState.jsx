import react from "react";

const ChangeNameState = () =>
{
    const [name,setName] = react.useState("Maara")

    const handleNameChange = () =>
    {
        setName("John")
    }

    return(
        <div>
            <h2>Name : {name}</h2>
            <button onClick={handleNameChange}>Change Name</button>
        </div>
    )
        
}

export default ChangeNameState