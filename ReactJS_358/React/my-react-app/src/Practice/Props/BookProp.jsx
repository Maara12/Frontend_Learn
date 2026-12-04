import React from "react";

class BookProp extends React.Component
{
    render()
    {
        return(
            <div>
               <p>{this.props.bookName} - {this.props.author} - {this.props.price}</p>
            </div>
        )
    }
}

export default BookProp