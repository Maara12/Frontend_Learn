import react from "react";

function ShowHideText(props)
{
    let [isVisible, SetVisibility] = react.useState(true)

    return(
        <div>
            {isVisible && <h2>{props.message}</h2>}
            <button onClick={() =>
                {
                    if(isVisible)
                    {
                        SetVisibility(false)
                    }
                    else
                    {
                        SetVisibility(true)
                    }
                }
            }>Toggle Visiblity</button>
        </div>
    )
}

export default ShowHideText