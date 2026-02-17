import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const fetchAnimals = createAsyncThunk("animals/fetchAnimals", async () => {
  const response = await api.get("/animals");
  return response.data;
});

const animalsSlice = createSlice({
  name: "animals",
  initialState: { animals: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnimals.pending, (state) => { state.loading = true })
      .addCase(fetchAnimals.fulfilled, (state, action) => { state.loading = false; state.animals = action.payload })
      .addCase(fetchAnimals.rejected, (state, action) => { state.loading = false; state.error = action.error.message });
  }
});

export default animalsSlice.reducer;
