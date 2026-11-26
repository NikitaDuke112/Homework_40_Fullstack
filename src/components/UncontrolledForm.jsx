import { useRef } from "react";

const UncontrolledForm = () => {
    const inputRef = useRef(null);
    
    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(inputRef.current.value);
    }

    return (
        <>
        <h1>UncontrolledForm</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" ref={inputRef}></input>
            <button type="sumbit">Console</button>
        </form>
        </>
    ); 
}

export default UncontrolledForm;