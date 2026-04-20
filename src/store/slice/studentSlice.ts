import type {
  IListParams,
  IListResponse,
  IPaginationParams,
  IStudent,
} from "@/types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface StudentState {
  loading: boolean;
  list?: IStudent[];
  filter?: IListParams;
  pagination?: IPaginationParams;
}

const initialState: StudentState = {
  loading: false,
  list: [],
  filter: {
    _page: 1,
    _limit: 15,
  },
  pagination: {
    _page: 1,
    _limit: 15,
    _totalRows: 15,
  },
};

const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {
    fetchStudentList(state, _action: PayloadAction<IListParams>) {
      state.loading = true;
    },
    fetchStudentListSuccess(
      state,
      action: PayloadAction<IListResponse<IStudent>>,
    ) {
      state.loading = false;
      state.list = action.payload.data;
      state.pagination = action.payload.pagination;
    },
    fetchStudentListFailed(state) {
      state.loading = false;
    },

    removeStudent(_state, _action: PayloadAction<number | string>) {
      // handled by saga
    },

    addStudent(state, _action: PayloadAction<IStudent>) {
      state.loading = true;
    },
    addStudentSuccess(state) {
      state.loading = false;
    },
    addStudentFailed(state) {
      state.loading = false;
    },

    updateStudent(state, _action: PayloadAction<IStudent>) {
      state.loading = true;
    },
    updateStudentSuccess(state) {
      state.loading = false;
    },
    updateStudentFailed(state) {
      state.loading = false;
    },

    setFilter(state, action: PayloadAction<IListParams>) {
      state.filter = action.payload;
    },
  },
});

// Actions
export const studentActions = studentSlice.actions;

// Reducer
const studentReducer = studentSlice.reducer;
export default studentReducer;
