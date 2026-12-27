export interface UserInput {
  readonly name: string;
  readonly email: string;
  readonly age: number;
}

export interface UserOutput extends UserInput {
  readonly _id: string;
}
