export interface User {
  id: number;
  fullName: string;
  username: string;
  email: string;
  phoneNumber: string;
  password: string;
  gender: "male" | "female" | "notsay";
}
