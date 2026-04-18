import { delay, put, takeEvery } from "redux-saga/effects";
import {
  incrementAsync,
  incrementAsyncSuccess,
  incrementAsyncFailure,
} from "../slice/counterSlice";

function* handleIncrementAsync() {
  try {
    // Giả lập gọi API hoặc delay
    yield delay(1000);
    yield put(incrementAsyncSuccess(1));
  } catch (error) {
    console.log(error);
    yield put(incrementAsyncFailure());
  }
}

export function* counterSaga() {
  yield takeEvery(incrementAsync.type, handleIncrementAsync);
}
