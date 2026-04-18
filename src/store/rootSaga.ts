import { all, fork } from "redux-saga/effects";
import { counterSaga } from "./saga/counterSaga";

export default function* rootSaga() {
  yield all([fork(counterSaga)]);
}
