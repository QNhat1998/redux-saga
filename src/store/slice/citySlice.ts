import type { ICity, IListResponse, IPaginationParams } from "@/types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CityState {
  loading: boolean;
  list: ICity[];
  pagination: IPaginationParams;
}

const initialState: CityState = {
  loading: false,
  list: [],
  pagination: {
    _page: 1,
    _limit: 10,
    _totalRows: 10,
  },
};

const citySlice = createSlice({
  name: "city",
  initialState,
  reducers: {
    fetchCityList(state) {
      state.loading = true;
    },
    fetchCityListSuccess(state, action: PayloadAction<IListResponse<ICity>>) {
      state.loading = false;
      state.list = action.payload.data;
      state.pagination = action.payload.pagination;
    },
    fetchCityListFailed(state) {
      state.loading = false;
    },
  },
});

// Actions
export const cityActions = citySlice.actions;

// Reducer
const cityReducer = citySlice.reducer;
export default cityReducer;
