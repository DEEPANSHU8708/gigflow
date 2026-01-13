import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchUserGigs } from '../store/slices/gigSlice'
import { fetchGigBids } from '../store/slices/bidSlice'
import { DollarSign, Eye, Edit, Trash2 } from 'lucide-react'

function DashboardPage() {
  const dispatch = useDispatch()
  const { userGigs, loading } = useSelector((state) => state.gigs)

  useEffect(() => {
    dispatch(fetchUserGigs())
  }, [dispatch])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Your Dashboard</h1>
        <p className="text-gray-600">Manage your posted gigs and track applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="card">
          <p className="text-gray-600 text-sm">Total Gigs Posted</p>
          <p className="text-4xl font-bold text-indigo-600">{userGigs.length}</p>
        </div>
        <div className="card">
          <p className="text-gray-600 text-sm">Open Gigs</p>
          <p className="text-4xl font-bold text-blue-600">
            {userGigs.filter((g) => g.status === 'open').length}
          </p>
        </div>
        <div className="card">
          <p className="text-gray-600 text-sm">Assigned Gigs</p>
          <p className="text-4xl font-bold text-green-600">
            {userGigs.filter((g) => g.status === 'assigned').length}
          </p>
        </div>
      </div>

      {/* Your Gigs */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">Your Posted Gigs</h2>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : userGigs.length > 0 ? (
          <div className="space-y-4">
            {userGigs.map((gig) => (
              <div key={gig._id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1">{gig.title}</h3>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-1">
                    {gig.description}
                  </p>
                  <div className="flex gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <DollarSign size={16} className="text-green-600" />
                      ${gig.budget}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      gig.status === 'open'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {gig.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/gig/${gig._id}`}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    title="View Gig"
                  >
                    <Eye size={20} />
                  </Link>
                  <button
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                    title="Edit Gig"
                  >
                    <Edit size={20} />
                  </button>
                  <button
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    title="Delete Gig"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">You haven't posted any gigs yet</p>
            <Link to="/post-gig" className="btn-primary inline-block">
              Post Your First Gig
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardPage
