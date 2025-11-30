export type UserRole = "admin" | "student";

export type User = {
  id: string;
  username: string;
  password: string;
  role: UserRole;
};

export type Subject = {
  name: string;
  marks: number;
};

export type StudentClass = {
  id: string;
  name: string;
};

export type Student = {
  id: string;
  name: string;
  rollNumber: string;
  classId: string;
  subjects: Subject[];
};
