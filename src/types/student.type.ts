export interface IStudent {
  id?: number;
  name: string;
  age: number;
  mark: number;
  gender: "male" | "female";
  city: string;
  createdAt?: string;
  updatedAt?: string;
}
