import http from "./http";
import type { IStudent, IListResponse, IListParams } from "../types";

const studentServices = {
  getAll(params: IListParams): Promise<IListResponse<IStudent>> {
    const url = "/students";
    return http.get(url, { params });
  },

  getById(id: string): Promise<IStudent> {
    const url = `/students/${id}`;
    return http.get(url);
  },

  add(data: IStudent): Promise<IStudent> {
    const url = "/students";
    return http.post(url, data);
  },

  update(data: IStudent): Promise<IStudent> {
    const url = `/students/${data.id}`;
    return http.patch(url, data);
  },

  remove(id: string): Promise<any> {
    const url = `/students/${id}`;
    return http.delete(url);
  },
};

export default studentServices;
