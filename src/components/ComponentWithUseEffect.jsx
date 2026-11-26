import { useEffect, useState } from "react";

const ComponentWithUseEffect = () => {
    const [users, setUsers] =  useState([]);

    useEffect(() => {
        const getUsers = async () => {
            const res = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await res.json();
            setUsers(data);
        }

        getUsers();
    }, []);

    return (
        <>
            <h1>useEffect</h1>
            <ul>
                {users.map(user => {
                    return <li key={user.id}>{user.name}</li>
                })}
            </ul>
        </>
    );
}

export default ComponentWithUseEffect;