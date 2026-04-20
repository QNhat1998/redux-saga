import http from "./http";
import type { ICity, IListResponse } from "../types";

const cityServices = {
  getAll(): Promise<IListResponse<ICity>> {
    return http.get("/cities", {
      params: {
        _limit: 10,
        _page: 1,
      },
    });
  },
};

export default cityServices;
