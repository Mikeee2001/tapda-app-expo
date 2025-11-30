import AsyncStorage from "@react-native-async-storage/async-storage";
import { Student, User, StudentClass } from "./types";

const USERS_KEY = "users";
const STUDENTS_KEY = "students";
const CLASSES_KEY = "classes"; // ✅ new key

// USERS
export async function loadUsers(): Promise<User[]> {
  const data = await AsyncStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}
export async function saveUsers(users: User[]) {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// STUDENTS
export async function loadStudents(): Promise<Student[]> {
  const data = await AsyncStorage.getItem(STUDENTS_KEY);
  return data ? JSON.parse(data) : [];
}
export async function saveStudents(students: Student[]) {
  await AsyncStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}

// ✅ CLASSES
export async function loadClasses(): Promise<StudentClass[]> {
  const data = await AsyncStorage.getItem(CLASSES_KEY);
  return data ? JSON.parse(data) : [];
}
export async function saveClasses(classes: StudentClass[]) {
  await AsyncStorage.setItem(CLASSES_KEY, JSON.stringify(classes));
}
