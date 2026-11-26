import { useState } from "react";

export const ControlledForm = () => {
    const [filter, setFilter] = useState("react");

    const handleChange = (event) => {
        setFilter(event.target.value);
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(filter);
    }

    return (
        <>
            <h1>ControlledForm:</h1>
            <form onSubmit={handleSubmit}>
                <select value={filter} onChange={handleChange}>
                    <option value="react">React</option>
                    <option value="vue">Vue</option>
                    <option value="angular">Angular</option>
                </select>
                <button type="submit">Console</button>
            </form>
        </>
    );
}