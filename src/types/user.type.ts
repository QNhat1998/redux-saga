export interface IUser {
  id: number | string;
  name: string;
}

export interface ILoginPayload {
  username: string;
  password: string;
}
