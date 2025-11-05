import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getMilk = createAsyncThunk("getMilk", async () => {
  const response = await axios.get(
    `https://milktrackrapp-default-rtdb.firebaseio.com/record.json`
  );
  const data = Object.entries(response.data);
  console.log("get milk called", data.length);
  return data;
});

const getMilkSlice = createSlice({
  name: "getMilkSlice",
  initialState: {
    data: [],
    totalMilk: 0,
    totalPrice: 0,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMilk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMilk.fulfilled, (state, action) => {
        state.data = action.payload;
        state.totalMilk = state.data?.reduce((accumulator, currentValue) => {
          return accumulator + currentValue[1].milkLitres;
        }, 0);

        state.totalPrice = state.data?.reduce((accumulator, currentValue) => {
          return accumulator + currentValue[1].milkPrice;
        }, 0);
        state.loading = false;
        state.error = null;
      })
      .addCase(getMilk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  actions: getMilkActions,
  reducer: getMilkReducer,
  selectors: getMilkSelectors,
} = getMilkSlice;

export const postMilk = createAsyncThunk("postMilk", async (data) => {
  const response = await axios.post(
    "https://milktrackrapp-default-rtdb.firebaseio.com/record.json",
    data
  );
  return response.data;
});

const postMilkSlice = createSlice({
  name: "postMilkSlice",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(postMilk.pending, (state) => {
        state.loading = true;
      })
      .addCase(postMilk.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(postMilk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  actions: postMilkActions,
  reducer: postMilkReducer,
  selectors: postMilkSelectors,
} = postMilkSlice;

export const editMilk = createAsyncThunk("editMilk", async ({ id, data }) => {
  const response = await axios.put(
    `https://milktrackrapp-default-rtdb.firebaseio.com/record/${id}.json`,
    data
  );
  return response.data; // Return the response data if needed
});

const editMilkSlice = createSlice({
  name: "editMilkSlice",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(editMilk.pending, (state) => {
        state.loading = true;
      })
      .addCase(editMilk.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(editMilk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  actions: editMilkActions,
  reducer: editMilkReducer,
  selectors: editMilkSelectors,
} = editMilkSlice;

export const deleteMilk = createAsyncThunk("deleteMilk", async (id) => {
  const response = await axios.delete(
    `https://milktrackrapp-default-rtdb.firebaseio.com/record/${id}.json`
  );
  // Handle response or do something with the data
  // console.log(response)
  if(response.status == 200){
    return id
  }
  return response.data;
});

const deleteMilkSlice = createSlice({
  name: "deleteMilkSlice",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(deleteMilk.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteMilk.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(deleteMilk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  actions: deleteMilkActions,
  reducer: deleteMilkReducer,
  selectors: deleteMilkSelectors,
} = deleteMilkSlice;
