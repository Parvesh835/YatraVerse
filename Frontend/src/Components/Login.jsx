import React, { useState } from 'react'
import { MdEmail, MdOutlinePassword } from "react-icons/md";
import image from '../assets/login.png'
import or_small from '../assets/or.png';
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext';

const Login = () => {

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const user = await login(email, password);
      const from = location.state?.from?.pathname;
      navigate(from || (user.role === 'admin' ? '/admin' : '/'), { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      style={{ "--signup-bg": `url(${image})` }}
      className="flex items-center justify-center p-5 bg-[#F3F4F6] max-md:bg-[image:var(--signup-bg)] bg-no-repeat bg-cover bg-center">
      <div className="flex items-center justify-center rounded-2xl">

        {/* image */}
        <div className="flex items-center justify-center rounded-xl h-[550px] max-md:hidden">
          <img className="w-full h-full object-contain rounded-l-2xl" src={image} alt="login" />
        </div>

        {/* form */}
        <div className="bg-[#8FA3B4] max-md:bg-[#8FA3B4]/50 rounded-r-2xl border-0 max-md:rounded-2xl h-[550px]">
          <div className='flex flex-col pt-10 pl-5 pb-5 gap-2'>
            <h1 className='flex font-semibold text-[#F2EDE5] text-3xl'>Login</h1>
            <p className='text-[#F2EDE5]'>Enter your details to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className='flex flex-col gap-5 w-96 p-5 pt-15 justify-center items-center'>

            <div className="bg-[#F2EDE5] flex gap-5 w-60 px-4 py-2 rounded-xl border-[#6B7280] border-1">
              <p><MdEmail size={20} color="#6B7280" /></p>
              <input
                className="border-none focus:outline-none"
                type='email'
                placeholder="Email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="bg-[#F2EDE5] flex gap-5 w-60 px-4 py-2 rounded-xl border-[#6B7280] border-1">
              <p><MdOutlinePassword size={20} color="#6B7280" /></p>
              <input
                className="border-none focus:outline-none"
                type='password'
                placeholder="Password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <p className='text-red-200 text-sm text-center'>{error}</p>}

            <div className="flex w-60 px-4 py-2 items-center justify-center rounded-xl border-[#6B7280]">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#3B82F6] text-white w-60 px-4 py-2 rounded-xl disabled:opacity-60 cursor-pointer">
                {submitting ? 'Logging in...' : 'Login'}
              </button>
            </div>

            <div>
              <img src={or_small} alt="or" />
            </div>

            <div>
              <p className='text-[#F2EDE5] text-sm'>
                New to YatraVerse? <Link to="/signup" className='text-[#3B82F6] cursor-pointer'>Signup</Link>
              </p>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Login