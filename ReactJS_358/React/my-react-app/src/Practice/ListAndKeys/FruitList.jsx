import react from "react";

function FruitList()
{
    const [fruits,setFruits] = react.useState(
        ["Apple", "Banana", "Orange", "Mango", "Grapes"]);

    const handleDelete = (fruitToDelete) => {
        const updatedFruits = fruits.filter((fruit) => fruit != fruitToDelete)
        setFruits(updatedFruits)
    }

    return(
        <div>
            <ul>
                {fruits.map((fruit) =>
                    <li 
                        key={fruit}>{fruit}
                        <button onClick={() => handleDelete(fruit)}>Delete</button>
                    </li>
                
                )}
            </ul>
        </div>
    )
}

export default FruitList