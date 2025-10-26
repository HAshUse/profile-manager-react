import React from 'react'
import { ArrowLeft, User, Briefcase, Mail, Phone, Hash } from 'lucide-react'
import { useParams, useNavigate } from 'react-router-dom'
import { useUser } from '../Hooks/newUser'

export default function profile() {

    const navigate = useNavigate()

    const { id } = useParams()
    const { users } = useUser()

    if (!users) return <h2>Loading...</h2>
    const user = users?.find(u => u.id === parseInt(id));
    if (!user) return <h2>User not Found</h2>

    function handleClick() {
        navigate("/")
    }

    return (
        <div className='profile-card'>
            <button className='profile-btn' onClick={handleClick}><ArrowLeft /> Return Home</button>
            <div>
                <User className='profile-user' />
                <h2 className='user'>{user.name}</h2>
                <span className='details'>
                    <p>
                        <span className='label'>
                            <Briefcase className='icon' /> Role
                        </span>
                        <span className='value'>{user.role}</span>
                    </p>

                    <p>
                        <span className='label'>
                            <Hash className='icon' /> User ID
                        </span>
                        <span className='value'>{user.id}</span>
                    </p>

                    <p>
                        <span className='label'>
                            <Mail className='icon' /> Email
                        </span>
                        <span className='value'>
                            {user.email && user.email.trim() !== "" ? user.email : "Not provided"}
                        </span>
                    </p>

                    <p>
                        <span className='label'>
                            <Phone className='icon' /> Phone
                        </span>
                        <span className='value'>
                            {user.phone ? user.phone : "Not provided"}
                        </span>
                    </p>
                </span>

            </div>
        </div>
    )
}
