import React, { useState } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage } from '../ui/avatar'
import { LogOut, User2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
  const { user } = useSelector(store => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  return (
    <nav className="h-[70px] relative w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between z-30 bg-gradient-to-r from-indigo-700 to-violet-500 transition-all">
      {/* Logo */}
      <Link to="/">
        <span className="text-2xl font-bold text-white">Job<span className="text-yellow-300">Sy</span></span>
      </Link>

      {/* Desktop Links */}
      <ul className="text-white md:flex hidden items-center gap-10">
        {user && user.role === 'recruiter' ? (
          <>
            <li><Link className="hover:text-white/70 transition" to="/admin/companies">Companies</Link></li>
            <li><Link className="hover:text-white/70 transition" to="/admin/jobs">Jobs</Link></li>
          </>
        ) : (
          <>
            <li><Link className="hover:text-white/70 transition" to="/">Home</Link></li>
            <li><Link className="hover:text-white/70 transition" to="/jobs">Jobs</Link></li>
            <li><Link className="hover:text-white/70 transition" to="/browse">Browse</Link></li>
          </>
        )}
      </ul>

      {/* Desktop Auth Buttons */}
      {!user ? (
        <div className="hidden md:flex items-center gap-3">
          <Link to="/login">
            <Button className="bg-white text-gray-700 text-sm hover:opacity-90 active:scale-95 transition-all w-28 h-10 rounded-full">
              Login
            </Button>
          </Link>
          <Link to="/signup">
            <Button className="bg-yellow-400 text-gray-900 text-sm hover:opacity-90 active:scale-95 transition-all w-28 h-10 rounded-full">
              Signup
            </Button>
          </Link>
        </div>
      ) : (
        <Popover>
          <PopoverTrigger asChild>
            <Avatar className="cursor-pointer ring-2 ring-yellow-300">
              <AvatarImage src={user?.profile?.profilePhoto} alt="@user" />
            </Avatar>
          </PopoverTrigger>
          <PopoverContent className="w-80 shadow-xl rounded-xl bg-white">
            <div>
              {/* Profile Header */}
              <div className="flex gap-3 items-center border-b pb-3 mb-3">
                <Avatar>
                  <AvatarImage src={user?.profile?.profilePhoto} alt="@user" />
                </Avatar>
                <div>
                  <h4 className="font-semibold">{user?.fullname}</h4>
                  <p className="text-sm text-gray-500">{user?.profile?.bio}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 text-gray-700">
                {user && user.role === 'student' && (
                  <div className="flex items-center gap-2 cursor-pointer hover:text-indigo-600">
                    <User2 size={18} />
                    <Link to="/profile">
                      <Button variant="link">View Profile</Button>
                    </Link>
                  </div>
                )}
                <div className="flex items-center gap-2 cursor-pointer hover:text-red-500">
                  <LogOut size={18} />
                  <Button onClick={logoutHandler} variant="link">Logout</Button>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      )}

      {/* Mobile Menu Button */}
      <button
        aria-label="menu-btn"
        type="button"
        className="menu-btn inline-block md:hidden active:scale-90 transition"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="#fff">
          <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z"/>
        </svg>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu absolute top-[70px] left-0 w-full bg-gradient-to-r from-indigo-700 to-violet-500 p-6 md:hidden">
          <ul className="flex flex-col space-y-4 text-white text-lg">
            {user && user.role === 'recruiter' ? (
              <>
                <li><Link to="/admin/companies" className="text-sm">Companies</Link></li>
                <li><Link to="/admin/jobs" className="text-sm">Jobs</Link></li>
              </>
            ) : (
              <>
                <li><Link to="/" className="text-sm">Home</Link></li>
                <li><Link to="/jobs" className="text-sm">Jobs</Link></li>
                <li><Link to="/browse" className="text-sm">Browse</Link></li>
              </>
            )}
          </ul>

          {!user ? (
            <div className="mt-6 flex flex-col gap-3">
              <Link to="/login">
                <Button className="bg-white text-gray-700 text-sm w-40 h-11 rounded-full">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-yellow-400 text-gray-900 text-sm w-40 h-11 rounded-full">
                  Signup
                </Button>
              </Link>
            </div>
          ) : (
            <div className="mt-6 flex flex-col gap-3 text-white">
              {user.role === 'student' && (
                <Link to="/profile" className="hover:underline">View Profile</Link>
              )}
              <button onClick={logoutHandler} className="hover:underline">Logout</button>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar
