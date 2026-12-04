import React from "react";

const ProductProp = ((props)=>
{
    return(
        <div>
            <h2>Product Display</h2>
            <p>Name : {props.name}</p>
            <p>Price : {props.price}</p>
        </div>
    )
})

export default ProductProp