import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Admin_Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate('/login');
    }
  };

  return (
    <header className='bg-[#06233d] text-white h-[70px] flex items-center justify-between px-10 max-sm:px-4'>
      <h1 className='text-xl font-bold'>YatraVerse Admin</h1>

      <nav className='flex items-center gap-6 text-sm font-semibold'>
        <NavLink to='/admin' end className='hover:text-[#3B82F6]'>Dashboard</NavLink>
        <NavLink to='/' className='hover:text-[#3B82F6]'>View Site</NavLink>
      </nav>

      <div className='flex items-center gap-4'>
        <span className='max-sm:hidden'>{user?.name}</span>
        <button
          onClick={handleLogout}
          className='bg-[#3B82F6] px-4 py-2 rounded-xl font-semibold cursor-pointer hover:bg-[#3B82F6]/80'>
          Logout
        </button>
      </div>
    </header>
  )
}

export default Admin_Header
