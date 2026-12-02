import React, { useState } from 'react'
import logo from '../assets/YatraVerse_Logo.png';
import { NavLink, useNavigate } from 'react-router-dom';
import Responsive from '../assets/navLinksFormobile.png';
import closeIcon from '../assets/close_icon.png';
import { useAuth } from '../context/AuthContext';

const Header = () => {

  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const closeSidebar = () => setIsOpen(false);

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      closeSidebar();
      navigate('/');
    }
  };

  const linkClass = 'text-[#6B7280] hover:text-[#3B82F6] hover:border-b';
  const primaryBtn = 'bg-[#3B82F6] px-5 py-3 rounded-xl font-semibold text-white cursor-pointer max-sm:px-3 max-sm:py-2 hover:scale-103';

  return (
    <header className='bg-[#F2EDE5] h-[90px] max-sm:h-[70px] flex items-center justify-between px-10 max-sm:px-5 max-md:px-3 max-md:gap-2'>

      {/* logo */}
      <div>
        <img src={logo} alt="logo" className='h-[90px] max-sm:h-[60px]' />
      </div>

      {/* nav links (desktop) */}
      <div className='flex gap-10 items-center justify-center text-base font-semibold max-sm:hidden max-md:text-xs'>
        <ul className='flex gap-5 text-base font-semibold'>
          <li className={linkClass}><NavLink to="/">Home</NavLink></li>
          <li className={linkClass}><NavLink to="/packages">Packages</NavLink></li>
          <li className={linkClass}><NavLink to="/about">About</NavLink></li>
          {user?.role === 'admin' && (
            <li className={linkClass}><NavLink to="/admin">Admin</NavLink></li>
          )}
        </ul>
      </div>

      {/* auth buttons */}
      <div className='flex gap-3 text-center items-center justify-center text-base'>
        {user ? (
          <>
            <span className='max-sm:hidden text-[#6B7280]'>Hi, {user.name}</span>
            <button onClick={handleLogout} className={primaryBtn}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className='max-sm:hidden text-[#6B7280] hover:text-[#3B82F6]'>Login</NavLink>
            <NavLink to="/signup">
              <button className={primaryBtn}>Get Started</button>
            </NavLink>
          </>
        )}
        <img
          className='h-[50px] w-[50px] cursor-pointer sm:hidden'
          src={Responsive}
          alt="Open menu"
          onClick={() => setIsOpen(true)}
        />
      </div>

      {/* overlay */}
      <div
        onClick={closeSidebar}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 sm:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      />

      {/* sidebar (mobile) */}
      <aside
        className={`fixed top-0 right-0 h-full w-40 bg-[#F2EDE5] z-50 transform transition-transform duration-300 sm:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

        {/* close button */}
        <div className='flex justify-center p-5'>
          <img
            onClick={closeSidebar}
            className="cursor-pointer h-[40px] w-[70px]"
            src={closeIcon}
            alt='Close menu'
          />
        </div>

        {/* nav links */}
        <ul className='flex flex-col gap-10 p-5 text-base font-semibold'>
          <li className={linkClass}><NavLink to="/" onClick={closeSidebar}>Home</NavLink></li>
          <li className={linkClass}><NavLink to="/packages" onClick={closeSidebar}>Packages</NavLink></li>
          <li className={linkClass}><NavLink to="/about" onClick={closeSidebar}>About</NavLink></li>

          {user?.role === 'admin' && (
            <li className={linkClass}><NavLink to="/admin" onClick={closeSidebar}>Admin</NavLink></li>
          )}

          {user ? (
            <li className={linkClass}>
              <button onClick={handleLogout} className='cursor-pointer'>Logout</button>
            </li>
          ) : (
            <li className={linkClass}><NavLink to="/login" onClick={closeSidebar}>Login</NavLink></li>
          )}
        </ul>

      </aside>

    </header>
  )
}

export default Header