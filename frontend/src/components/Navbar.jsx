import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../store/slices/authSlice'
import { Menu, X, LogOut, Plus, Briefcase } from 'lucide-react'
import { useState } from 'react'
import GigFlowLogo from './GigFlowLogo'

function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = async () => {
    await dispatch(logout())
    navigate('/')
  }

  return (
    <nav className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-white/60">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="hover-lift">
            <GigFlowLogo />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {isAuthenticated && (
              <Link to="/" className="text-gray-700 hover:text-teal-600">
                Browse Gigs
              </Link>
            )}
            
            {isAuthenticated ? (
              <>
                <Link
                  to="/post-gig"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg btn-primary hover-lift"
                >
                  <Plus size={18} />
                  Post Gig
                </Link>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 text-gray-700 hover:text-teal-600"
                >
                  <Briefcase size={18} />
                  Dashboard
                </Link>
                <Link
                  to="/my-bids"
                  className="text-gray-700 hover:text-teal-600"
                >
                  My Bids
                </Link>
                <div className="flex items-center gap-3 border-l pl-6">
                  <span className="text-gray-700">{user?.name}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-600 hover:text-red-700 hover-lift"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-indigo-600"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg btn-primary hover-lift"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 hover:text-teal-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {isAuthenticated && (
              <Link to="/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                Browse Gigs
              </Link>
            )}
            {isAuthenticated ? (
              <>
                <Link
                  to="/post-gig"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Post Gig
                </Link>
                <Link
                  to="/dashboard"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Dashboard
                </Link>
                <Link
                  to="/my-bids"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  My Bids
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
