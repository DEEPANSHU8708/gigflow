import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchGigs } from '../store/slices/gigSlice'
import FeaturesSection from '../components/FeaturesSection'
import { DollarSign, MapPin, Star } from 'lucide-react'

function HomePage() {
  const dispatch = useDispatch()
  const { gigs, loading } = useSelector((state) => state.gigs)
  const { isAuthenticated } = useSelector((state) => state.auth)
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchGigs({ search }))
    }
  }, [search, dispatch, isAuthenticated])

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-brand text-white py-20 px-6 rounded-2xl mb-12 shadow-glow relative overflow-hidden">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Connect with Top Freelancers
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-95">
            Post projects, receive bids, and hire the right talent fast.
          </p>
          <div className="flex justify-center gap-4">
            {isAuthenticated ? (
              <>
                <Link to="/post-gig" className="btn-primary px-6 py-3 rounded-xl hover-lift">Post a Gig</Link>
                <Link to="/my-bids" className="btn-outline px-6 py-3 rounded-xl hover-lift">My Bids</Link>
              </>
            ) : (
              <>
                <Link to="/register" className="btn-primary px-6 py-3 rounded-xl hover-lift">Get Started Free</Link>
                <Link to="/login" className="btn-outline px-6 py-3 rounded-xl hover-lift">Login</Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Show Features for unauthenticated users */}
      {!isAuthenticated ? (
        <FeaturesSection />
      ) : (
        <>
          {/* Search Bar - Only for authenticated users */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Search gigs by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input w-full"
            />
          </div>

          {/* Gigs Grid - Only for authenticated users */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading gigs...</p>
            </div>
          ) : gigs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gigs.map((gig) => (
                <Link key={gig._id} to={`/gig/${gig._id}`}>
                  <div className="card cursor-pointer h-full hover-lift">
                    <h3 className="text-xl font-semibold mb-2 line-clamp-2">
                      {gig.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {gig.description}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <DollarSign size={18} className="text-green-600" />
                        <span className="font-bold text-lg">${gig.budget}</span>
                      </div>
                      {gig.status === 'assigned' && (
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                          Assigned
                        </span>
                      )}
                      {gig.status === 'open' && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                          Open
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center gap-2">
                        <Star size={16} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-sm">{gig.ownerId?.rating || 5}</span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {gig.ownerId?.name || 'Client'}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No gigs found</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default HomePage
