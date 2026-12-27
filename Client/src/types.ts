export interface ApiResponse<T> {
  readonly success: boolean;
  readonly message: string;
  readonly data: T;
}

export interface UserInput {
  readonly name: string;
  readonly email: string;
  readonly age: number;
}

export interface UserOutput extends UserInput {
  readonly _id: string;
}

export type FormField = keyof UserInput;

export enum RequestState {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error'
}

export const ApiRoutes = {
  users: '/',
  createUser: '/createUser',
  getUser: '/getUser',
  updateUser: '/updateUser',
  deleteUser: '/deleteUser'
} as const;

export type ApiRoute = (typeof ApiRoutes)[keyof typeof ApiRoutes];
