import React from 'react'
import { useUser } from '../Hooks/newUser'
import UserCards from './UserCards'
import "../App.css"

export default function Home() {

    const { users } = useUser()

    if (!users || users.length === 0) {
        return <h2>Loading...</h2>
    }
    return (
        <div className='all-cards'>
            {users.map((user) => (
                <UserCards key={user.id} user={user} />
            ))}
        </div>
    )

}
