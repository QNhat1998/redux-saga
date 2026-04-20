import { all, fork } from "redux-saga/effects";
import { counterSaga } from "./saga/counterSaga";
import authSaga from "./saga/authSaga";
import dashboardSaga from "./saga/dashboardSaga";
import studentSaga from "./saga/studentSaga";
import citySaga from "./saga/citySaga";

export default function* rootSaga() {
  yield all([
    fork(counterSaga),
    fork(authSaga),
    fork(dashboardSaga),
    fork(studentSaga),
    fork(citySaga),
  ]);
}
