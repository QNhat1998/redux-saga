import type { IStudent } from "@/types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface IDashboardStatistics {
  maleCount: number;
  femaleCount: number;
  highMarkCount: number;
  lowMarkCount: number;
}

export interface IRankingByCity {
  cityId: string;
  rankingList: IStudent[];
}

export interface IDashboardState {
  loading: boolean;
  statistics: IDashboardStatistics;
  highestStudentList: IStudent[];
  lowestStudentList: IStudent[];
  rankingByCityList: IRankingByCity[];
}

const initialState: IDashboardState = {
  loading: false,
  statistics: {
    maleCount: 0,
    femaleCount: 0,
    highMarkCount: 0,
    lowMarkCount: 0,
  },
  highestStudentList: [],
  lowestStudentList: [],
  rankingByCityList: [],
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    fetchData(state) {
      state.loading = true;
    },
    fetchDataSuccess(state) {
      state.loading = false;
    },
    fetchDataFailed(state) {
      state.loading = false;
    },

    setStatistics(state, action: PayloadAction<IDashboardStatistics>) {
      state.statistics = action.payload;
    },
    setHighestStudentList(state, action: PayloadAction<IStudent[]>) {
      state.highestStudentList = action.payload;
    },
    setLowestStudentList(state, action: PayloadAction<IStudent[]>) {
      state.lowestStudentList = action.payload;
    },
    setRankingByCityList(state, action: PayloadAction<IRankingByCity[]>) {
      state.rankingByCityList = action.payload;
    },
  },
});

// Actions
export const dashboardActions = dashboardSlice.actions;
// Reducer
const dashboardReducer = dashboardSlice.reducer;
export default dashboardReducer;
