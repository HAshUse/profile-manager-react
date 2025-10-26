import React from 'react'
import { User, Briefcase, ArrowRight, } from 'lucide-react'
import { Link } from 'react-router-dom';

export default function UserCards({ user }) {

  const { name, role, id, phone, email } = user;

  return (
    <div>
      <Link to={`/profile/${id}`} className='Link'>
        <div className='user-card'>
          <User className='user-icon' size={80} />
          <h2>{user.name}</h2>
          <span><Briefcase className='shop-icon' size={20} /><p>{user.role}</p></span>
          <button className='view-btn'>View Details    <ArrowRight className="arrow"/></button>
        </div>
      </Link>
    </div>
  )
}
