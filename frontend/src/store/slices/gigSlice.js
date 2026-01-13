import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api.js'

export const fetchGigs = createAsyncThunk(
  'gigs/fetchGigs',
  async ({ search = '', category = '' }, { rejectWithValue }) => {
    try {
      const response = await api.get('/gigs', {
        params: { search, category },
      })
      return response.data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch gigs')
    }
  }
)

export const fetchUserGigs = createAsyncThunk(
  'gigs/fetchUserGigs',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/gigs/user/my-gigs')
      return response.data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user gigs')
    }
  }
)

export const createGig = createAsyncThunk(
  'gigs/createGig',
  async (gigData, { rejectWithValue }) => {
    try {
      const response = await api.post('/gigs', gigData)
      return response.data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create gig')
    }
  }
)

export const fetchGigById = createAsyncThunk(
  'gigs/fetchGigById',
  async (gigId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/gigs/${gigId}`)
      return response.data.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch gig')
    }
  }
)

const initialState = {
  gigs: [],
  userGigs: [],
  selectedGig: null,
  loading: false,
  error: null,
}

const gigSlice = createSlice({
  name: 'gigs',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGigs.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchGigs.fulfilled, (state, action) => {
        state.loading = false
        state.gigs = action.payload
      })
      .addCase(fetchGigs.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(createGig.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createGig.fulfilled, (state, action) => {
        state.loading = false
        state.userGigs.push(action.payload)
      })
      .addCase(createGig.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchUserGigs.fulfilled, (state, action) => {
        state.userGigs = action.payload
      })
      .addCase(fetchGigById.fulfilled, (state, action) => {
        state.selectedGig = action.payload
      })
  },
})

export const { clearError } = gigSlice.actions
export default gigSlice.reducer
