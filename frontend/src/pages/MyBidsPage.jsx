import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchUserBids } from '../store/slices/bidSlice'
import { getSocket } from '../services/socket'
import { DollarSign } from 'lucide-react'

function MyBidsPage() {
  const dispatch = useDispatch()
  const { userBids, loading } = useSelector((state) => state.bids)

  useEffect(() => {
    dispatch(fetchUserBids())

    // Listen for hired notifications and refresh bids
    const socket = getSocket()
    if (socket) {
      const handleHiredNotification = () => {
        dispatch(fetchUserBids())
      }
      socket.on('hired_notification', handleHiredNotification)
      
      return () => {
        socket.off('hired_notification', handleHiredNotification)
      }
    }
  }, [dispatch])

  const groupedBids = {
    pending: userBids.filter((b) => b.status === 'pending'),
    hired: userBids.filter((b) => b.status === 'hired'),
    rejected: userBids.filter((b) => b.status === 'rejected'),
  }

  const BidCard = ({ bid }) => (
    <div className="card">
      <div className="flex justify-between items-start mb-3">
        <div>
          <Link
            to={`/gig/${bid.gigId._id}`}
            className="text-lg font-semibold text-indigo-600 hover:underline"
          >
            {bid.gigId.title}
          </Link>
          <p className="text-sm text-gray-600">
            Posted by {bid.gigId.ownerId?.name || 'Client'}
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-green-600">
            ${bid.bidAmount}
          </p>
          <p className={`text-xs font-medium ${
            bid.status === 'pending'
              ? 'text-yellow-600'
              : bid.status === 'hired'
              ? 'text-green-600'
              : 'text-red-600'
          }`}>
            {bid.status.toUpperCase()}
          </p>
        </div>
      </div>

      <p className="text-gray-700 mb-3">{bid.message}</p>

      <div className="text-xs text-gray-500">
        Bid submitted {new Date(bid.createdAt).toLocaleDateString()}
      </div>
    </div>
  )

  return (
    <div>
      <h1 className="text-4xl font-bold mb-2">My Bids</h1>
      <p className="text-gray-600 mb-8">Track all your bid submissions and outcomes</p>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : userBids.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500 mb-4">You haven't placed any bids yet</p>
          <Link to="/" className="btn-primary inline-block">
            Browse Gigs
          </Link>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Active Bids */}
          {groupedBids.pending.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                Pending Bids ({groupedBids.pending.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {groupedBids.pending.map((bid) => (
                  <BidCard key={bid._id} bid={bid} />
                ))}
              </div>
            </div>
          )}

          {/* Hired Bids */}
          {groupedBids.hired.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                Hired ({groupedBids.hired.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {groupedBids.hired.map((bid) => (
                  <BidCard key={bid._id} bid={bid} />
                ))}
              </div>
            </div>
          )}

          {/* Rejected Bids */}
          {groupedBids.rejected.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                Rejected ({groupedBids.rejected.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {groupedBids.rejected.map((bid) => (
                  <BidCard key={bid._id} bid={bid} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default MyBidsPage
