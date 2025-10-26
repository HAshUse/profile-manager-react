import { createContext, useEffect, useState } from "react";

export const UserContext = createContext();

export default function UserProvider({ children }) {

    const [users, setUsers] = useState()

    useEffect(() => {
        setTimeout(() => {
            setUsers([
                {
                    id: 1,
                    name: "Tushar Shinde",
                    role: "Developer",
                    email:"",
                    phone:6300798654
                },
                {
                    id: 2,
                    name: "Priya Singh",
                    role: "Designer",
                    email:"priyaSingh@gmail.com",
                    phone:""
                },
                {
                    id: 3,
                    name: "Aryan Mehta",
                    role: "Manager",
                    email:"",
                    phone:""
                }
            ])
        }, 2000)
    }, [])

    return (
        <UserContext.Provider value={{ users, setUsers }} >
            {children}
        </UserContext.Provider>
    )
}
