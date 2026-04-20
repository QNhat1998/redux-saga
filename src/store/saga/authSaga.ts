import type { ILoginPayload } from "@/types";
import type { PayloadAction } from "@reduxjs/toolkit";
import { call, delay, fork, put, take } from "redux-saga/effects";
import { authActions } from "../slice/authSlice";
import { router } from "@/router";

function* handleLogin(payload: ILoginPayload) {
  console.log("handleLogin", payload);
  yield delay(2000);
  localStorage.setItem("access_token", "123456789");
  yield put(
    authActions.loginSuccess({
      id: 1,
      name: "Admin",
    }),
  );
  yield call([router, router.navigate], "/admin");
}

function* handleLogout() {
  console.log("handleLogout");
  yield delay(1000);
  localStorage.removeItem("access_token");
  yield call([router, router.navigate], "/login");
}

function* watchLoginFlow() {
  while (true) {
    const isLoggedIn = Boolean(localStorage.getItem("access_token"));
    if (!isLoggedIn) {
      const action: PayloadAction<ILoginPayload> = yield take(
        authActions.login.type,
      );
      yield fork(handleLogin, action.payload);
    }

    yield take(authActions.logout.type);
    yield call(handleLogout);
  }
}

export default function* authSaga() {
  yield fork(watchLoginFlow);
}
