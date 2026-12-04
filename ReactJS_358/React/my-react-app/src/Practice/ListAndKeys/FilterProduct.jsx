import react from "react";

function FilterProduct()
{
    const products = [
        { id: 1, name: 'Laptop', category: 'Electronics' },
        { id: 2, name: 'Headphones', category: 'Electronics' },
        { id: 3, name: 'Running Shoes', category: 'Fashion' },
        { id: 4, name: 'Coffee Mug', category: 'Kitchen' },
        { id: 5, name: 'Backpack', category: 'Fashion' },
    ];

    const [filerProd, setFilter] = react.useState("All")

    const handleFilter = () =>
    {
        if(filerProd === "All")
        {
            return products;
        }
        else
        {
            return  products.filter(prod => prod.category === filerProd)
        }
    }

    return(
        <div>
            <select value={filerProd}
                onChange={(e) => setFilter(e.target.value) }
            >
                <option value={"All"}>All</option>
                <option value={"Electronics"}>Electronics</option>
                <option value={"Fashion"}>Fashion</option>
            </select>

            <ol>
                {handleFilter().map((prod) =>
                    <li key={prod.id}>{prod.id} - {prod.name} - {prod.category}</li>
                )}
            </ol>
        </div>
    )
}

export default FilterProduct