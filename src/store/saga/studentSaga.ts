import { call, put, takeLatest, select } from "redux-saga/effects";
import { studentActions } from "../slice/studentSlice";
import { type PayloadAction } from "@reduxjs/toolkit";
import { type IListParams, type IListResponse, type IStudent } from "@/types";
import studentServices from "@/services/student.services";
import { toast } from "react-toastify";

function* fetchStudentList(action: PayloadAction<IListParams>) {
  try {
    const response: IListResponse<IStudent> = yield call(
      studentServices.getAll,
      action.payload,
    );
    yield put(studentActions.fetchStudentListSuccess(response));
  } catch (error) {
    console.log("Failed to fetch student list", error);
    yield put(studentActions.fetchStudentListFailed());
  }
}

function* handleRemoveStudent(action: PayloadAction<string | number>) {
  try {
    yield call(studentServices.remove, action.payload.toString());
    toast.success("Xóa sinh viên thành công!");

    // Refresh student list after successful removal
    const filter: IListParams = yield select(
      (state: any) => state.student.filter,
    );
    yield put(studentActions.fetchStudentList(filter));
  } catch (error) {
    console.log("Failed to remove student", error);
    toast.error("Có lỗi xảy ra khi xóa sinh viên.");
  }
}

function* handleAddStudent(action: PayloadAction<IStudent>) {
  try {
    yield call(studentServices.add, action.payload);
    yield put(studentActions.addStudentSuccess());
    toast.success("Thêm sinh viên thành công!");
  } catch (error) {
    console.log("Failed to add student", error);
    yield put(studentActions.addStudentFailed());
    toast.error("Có lỗi xảy ra khi thêm sinh viên.");
  }
}

function* handleUpdateStudent(action: PayloadAction<IStudent>) {
  try {
    yield call(studentServices.update, action.payload);
    yield put(studentActions.updateStudentSuccess());
    toast.success("Cập nhật sinh viên thành công!");
  } catch (error) {
    console.log("Failed to update student", error);
    yield put(studentActions.updateStudentFailed());
    toast.error("Có lỗi xảy ra khi cập nhật sinh viên.");
  }
}

export default function* studentSaga() {
  yield takeLatest(studentActions.fetchStudentList.type, fetchStudentList);
  yield takeLatest(studentActions.removeStudent.type, handleRemoveStudent);
  yield takeLatest(studentActions.addStudent.type, handleAddStudent);
  yield takeLatest(studentActions.updateStudent.type, handleUpdateStudent);
}
