import react from "react"

function PasswordToggle()
{
    const [toggle, setToggle] = react.useState(false)

    return(
        <div>
            <h2>Password Toggle</h2>
            <input type={toggle ? "text" : "password"} placeholder="Enter Password" />
            <button onClick={()=>setToggle(!toggle)} >{toggle ? "Hide" : "Show"}</button>
        </div>
    )
}

export default PasswordToggle