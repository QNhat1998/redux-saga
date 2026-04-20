import { call, put, takeLatest } from "redux-saga/effects";
import { cityActions } from "../slice/citySlice";
import cityServices from "@/services/city.services";
import type { ICity, IListResponse } from "@/types";

function* fetchCityList() {
  try {
    const response: IListResponse<ICity> = yield call(cityServices.getAll);
    yield put(cityActions.fetchCityListSuccess(response));
  } catch (error) {
    console.log("Failed to fetch city list", error);
    yield put(cityActions.fetchCityListFailed());
  }
}

export default function* citySaga() {
  yield takeLatest(cityActions.fetchCityList.type, fetchCityList);
}
