import { createSlice } from '@reduxjs/toolkit';

const searchSlice = createSlice({
    name: 'search',
    initialState: {
        query: '',
        results: [],
        loading: false,
        error: null,
    },
    reducers: {
        setSearchQuery: (state, action) => {
            state.query = action.payload;
        },
        setSearchResults: (state, action) => {
            state.results = Array.isArray(action.payload) ? action.payload : [];
            state.loading = false;
            state.error = null;
        },
        setSearchLoading: (state) => {
            state.loading = true;
            state.error = null;
        },
        setSearchError: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    }
});

export const { setSearchQuery, setSearchResults, setSearchLoading, setSearchError } = searchSlice.actions;
export default searchSlice.reducer;