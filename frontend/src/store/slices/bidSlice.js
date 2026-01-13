import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api.js'

export const submitBid = createAsyncThunk(
  'bids/submitBid',
  async (bidData, { rejectWithValue }) => {
    try {
      const response = await api.post('/bids', bidData)
      return response.data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to submit bid')
    }
  }
)

export const fetchUserBids = createAsyncThunk(
  'bids/fetchUserBids',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/bids/user/my-bids')
      return response.data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user bids')
    }
  }
)

export const fetchGigBids = createAsyncThunk(
  'bids/fetchGigBids',
  async (gigId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/bids/gig/${gigId}`)
      return response.data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch gig bids')
    }
  }
)

export const hireBidder = createAsyncThunk(
  'bids/hireBidder',
  async (bidId, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/bids/${bidId}/hire`)
      return response.data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to hire bidder')
    }
  }
)

const initialState = {
  userBids: [],
  gigBids: [],
  loading: false,
  error: null,
}

const bidSlice = createSlice({
  name: 'bids',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitBid.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(submitBid.fulfilled, (state, action) => {
        state.loading = false
        state.userBids.push(action.payload)
      })
      .addCase(submitBid.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchUserBids.fulfilled, (state, action) => {
        state.userBids = action.payload
      })
      .addCase(fetchGigBids.fulfilled, (state, action) => {
        state.gigBids = action.payload
      })
      .addCase(hireBidder.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(hireBidder.fulfilled, (state, action) => {
        state.loading = false
        // Update the bid status in the list
        const bidIndex = state.gigBids.findIndex(b => b._id === action.payload._id)
        if (bidIndex !== -1) {
          state.gigBids[bidIndex].status = 'hired'
        }
      })
      .addCase(hireBidder.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError } = bidSlice.actions
export default bidSlice.reducer
