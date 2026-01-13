import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { fetchGigById } from '../store/slices/gigSlice'
import { fetchGigBids, submitBid, hireBidder } from '../store/slices/bidSlice'
import { DollarSign, Calendar, AlertCircle, Check } from 'lucide-react'

function GigDetailsPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { selectedGig } = useSelector((state) => state.gigs)
  const { user } = useSelector((state) => state.auth)
  const { gigBids, loading: bidsLoading } = useSelector((state) => state.bids)
  const [bidMessage, setBidMessage] = useState('')
  const [bidAmount, setBidAmount] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showBids, setShowBids] = useState(false)

  useEffect(() => {
    dispatch(fetchGigById(id))
  }, [id, dispatch])

  useEffect(() => {
    if (selectedGig?.ownerId?._id === user?.id) {
      dispatch(fetchGigBids(id))
    }
  }, [id, selectedGig, user, dispatch])

  const handleSubmitBid = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!user?.id) {
      setError('You must be logged in to bid')
      return
    }

    if (selectedGig.ownerId._id === user.id) {
      setError('You cannot bid on your own gig')
      return
    }

    if (!bidMessage || !bidAmount) {
      setError('Please fill in all fields')
      return
    }

    const result = await dispatch(
      submitBid({
        gigId: id,
        message: bidMessage,
        bidAmount: parseFloat(bidAmount),
      })
    )

    if (result.payload) {
      setSuccess('Bid submitted successfully!')
      setBidMessage('')
      setBidAmount('')
      setTimeout(() => setSuccess(''), 3000)
    }
  }

  const handleHireBidder = async (bidId) => {
    const result = await dispatch(hireBidder(bidId))
    if (result.payload) {
      setSuccess('Freelancer hired successfully!')
      setTimeout(() => {
        dispatch(fetchGigById(id))
        dispatch(fetchGigBids(id))
      }, 1000)
    }
  }

  if (!selectedGig) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Loading...</p>
      </div>
    )
  }

  const isOwner = selectedGig.ownerId._id === user?.id

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-2">
        <div className="card">
          <h1 className="text-3xl font-bold mb-4">{selectedGig.title}</h1>

          <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b">
            <div className="flex items-center gap-2">
              <DollarSign size={20} className="text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Budget</p>
                <p className="text-xl font-bold">${selectedGig.budget}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                selectedGig.status === 'open'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-green-100 text-green-800'
              }`}>
                {selectedGig.status === 'open' ? 'Open' : 'Assigned'}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Description</h2>
            <p className="text-gray-700 whitespace-pre-wrap">
              {selectedGig.description}
            </p>
          </div>

          {selectedGig.skills && selectedGig.skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-3">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {selectedGig.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {selectedGig.deadline && (
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar size={18} />
              <span>
                Deadline: {new Date(selectedGig.deadline).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>

        {/* Client Info */}
        <div className="card mt-6">
          <h2 className="text-xl font-semibold mb-4">About the Client</h2>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-indigo-200 rounded-full flex items-center justify-center text-2xl">
              👤
            </div>
            <div>
              <p className="font-semibold">{selectedGig.ownerId.name}</p>
              <p className="text-yellow-500">
                ⭐ {selectedGig.ownerId.rating} / 5
              </p>
            </div>
          </div>
        </div>

        {/* Bids Section (Owner Only) */}
        {isOwner && (
          <div className="card mt-6">
            <button
              onClick={() => setShowBids(!showBids)}
              className="w-full flex justify-between items-center"
            >
              <h2 className="text-xl font-semibold">
                Bids ({gigBids.length})
              </h2>
              <span>{showBids ? '▲' : '▼'}</span>
            </button>

            {showBids && (
              <div className="mt-4 space-y-4">
                {bidsLoading ? (
                  <p>Loading bids...</p>
                ) : gigBids.length > 0 ? (
                  gigBids.map((bid) => (
                    <div
                      key={bid._id}
                      className="p-4 border rounded-lg"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-semibold">
                            {bid.freelancerId.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {bid.freelancerId.email}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">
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
                      {bid.status === 'pending' && (
                        <button
                          onClick={() => handleHireBidder(bid._id)}
                          className="btn-primary text-sm"
                        >
                          Hire This Freelancer
                        </button>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No bids yet</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sidebar - Bid Form */}
      {!isOwner && selectedGig.status === 'open' && (
        <div>
          <div className="card sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Place Your Bid</h2>

            {error && (
              <div className="flex gap-3 p-3 bg-red-50 border border-red-200 rounded-lg mb-4">
                <AlertCircle size={18} className="text-red-600 flex-shrink-0" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {success && (
              <div className="flex gap-3 p-3 bg-green-50 border border-green-200 rounded-lg mb-4">
                <Check size={18} className="text-green-600 flex-shrink-0" />
                <p className="text-sm text-green-700">{success}</p>
              </div>
            )}

            <form onSubmit={handleSubmitBid} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Your Bid Amount ($)
                </label>
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  placeholder="500"
                  className="input"
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Cover Letter
                </label>
                <textarea
                  value={bidMessage}
                  onChange={(e) => setBidMessage(e.target.value)}
                  placeholder="Tell the client why you're the best fit..."
                  rows={5}
                  className="input"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full hover-lift rounded-xl py-3"
              >
                Submit Bid
              </button>
            </form>
          </div>
        </div>
      )}

      {!isOwner && selectedGig.status === 'assigned' && (
        <div className="card">
          <p className="text-center text-gray-600">
            This gig has been assigned to another freelancer.
          </p>
        </div>
      )}
    </div>
  )
}

export default GigDetailsPage
