import { all, call, put, takeLatest } from "redux-saga/effects";
import { dashboardActions, type IRankingByCity } from "../slice/dashboardSlice";
import type { ICity, IListResponse, IStudent } from "@/types";
import studentServices from "@/services/student.services";
import cityServices from "@/services/city.services";

function* fetchStatistics() {
  const responseList: Array<IListResponse<IStudent>> = yield all([
    call(studentServices.getAll, { _page: 1, _limit: 1, gender: "male" }),
    call(studentServices.getAll, { _page: 1, _limit: 1, gender: "female" }),
    call(studentServices.getAll, { _page: 1, _limit: 1, mark_gte: 8 }),
    call(studentServices.getAll, { _page: 1, _limit: 1, mark_lte: 5 }),
  ]);

  const statisticList = responseList.map((x) => x.pagination._totalRows);
  const [maleCount, femaleCount, highMarkCount, lowMarkCount] = statisticList;
  yield put(
    dashboardActions.setStatistics({
      maleCount,
      femaleCount,
      highMarkCount,
      lowMarkCount,
    }),
  );
}

function* fetchHighestStudentList() {
  const { data }: IListResponse<IStudent> = yield call(studentServices.getAll, {
    _limit: 10,
    _page: 1,
    _sort: "mark",
    _order: "desc",
  });
  yield put(dashboardActions.setHighestStudentList(data));
}

function* fetchLowestStudentList() {
  const { data }: IListResponse<IStudent> = yield call(studentServices.getAll, {
    _limit: 10,
    _page: 1,
    _sort: "mark",
    _order: "asc",
  });
  yield put(dashboardActions.setLowestStudentList(data));
}

function* fetchRankingByCityList() {
  // Fetch city list
  const { data: cityList }: IListResponse<ICity> = yield call(
    cityServices.getAll,
  );

  // Fetch ranking per city
  const callList = cityList.map((x) =>
    call(studentServices.getAll, {
      _page: 1,
      _limit: 5,
      _sort: "mark",
      _order: "desc",
      city: x.code,
    }),
  );
  
  const responseList: Array<IListResponse<IStudent>> = yield all(callList);
  
  const rankingByCityList: IRankingByCity[] = responseList.map((x, idx) => ({
    cityId: cityList[idx].code,
    rankingList: x.data,
  }));

  yield put(dashboardActions.setRankingByCityList(rankingByCityList));
}

function* fetchDashboardData() {
  try {
    yield all([
      call(fetchStatistics),
      call(fetchHighestStudentList),
      call(fetchLowestStudentList),
      call(fetchRankingByCityList),
    ]);
    yield put(dashboardActions.fetchDataSuccess());
  } catch (error) {
    console.log("Dashboard Saga Error:", error);
    yield put(dashboardActions.fetchDataFailed());
  }
}

export default function* dashboardSaga() {
  yield takeLatest(dashboardActions.fetchData.type, fetchDashboardData);
}
