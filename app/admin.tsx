import React, { useEffect, useState } from "react";
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { loadStudents, saveStudents, loadClasses, saveClasses } from "./storage";
import { Student, Subject, StudentClass } from "./types";

export default function AdminScreen() {
  const [studentList, setStudentList] = useState<Student[]>([]);
  const [classList, setClassList] = useState<StudentClass[]>([]);

  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [classId, setClassId] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [marks, setMarks] = useState("");
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [newClassName, setNewClassName] = useState("");

 useEffect(() => {
  const init = async () => {
    const existingStudents = await loadStudents();
    const existingClasses = await loadClasses(); // load classes
    setStudentList(existingStudents);
    setClassList(existingClasses);
  };
  init();
}, []);


  const addSubject = () => {
    if (!subjectName || !marks) {
      Alert.alert("Missing fields", "Enter subject and marks.");
      return;
    }
    setSubjects(prev => [...prev, { name: subjectName, marks: parseInt(marks, 10) }]);
    setSubjectName("");
    setMarks("");
  };

  const createClass = async () => {
  if (!newClassName.trim()) {
    Alert.alert("Missing class name");
    return;
  }
  const newClass: StudentClass = {
    id: Date.now().toString(),
    name: newClassName.trim(),
  };
  const updated = [...classList, newClass];
  setClassList(updated);
  await saveClasses(updated); // ✅ persist class list
  setClassId(newClass.id);
  setNewClassName("");
};


  const submitStudent = async () => {
    if (!name || !rollNumber || !classId || subjects.length === 0) {
      Alert.alert("Missing fields", "Fill student info and add at least one subject.");
      return;
    }

    if (studentList.some(s => s.rollNumber === rollNumber)) {
      Alert.alert("Duplicate", "A student with this roll number already exists.");
      return;
    }

    const newStudent: Student = {
      id: Date.now().toString(),
      name,
      rollNumber,
      classId,
      subjects,
    };

    const updated = [...studentList, newStudent];
    setStudentList(updated);
    await saveStudents(updated);

    setName(""); setRollNumber(""); setSubjects([]);
    Alert.alert("Success", "Student and grades saved.");
  };

  const calculateResult = (student: Student) => {
    const total = student.subjects.reduce((sum, s) => sum + s.marks, 0);
    const percentage = (total / (student.subjects.length * 100)) * 100;

    let grade = "F";
    if (percentage >= 93) grade = "A";
    else if (percentage >= 90) grade = "A-";
    else if (percentage >= 87) grade = "B+";
    else if (percentage >= 83) grade = "B";
    else if (percentage >= 80) grade = "B-";
    else if (percentage >= 77) grade = "C+";
    else if (percentage >= 73) grade = "C";
    else if (percentage >= 70) grade = "C-";
    else if (percentage >= 67) grade = "D+";
    else if (percentage >= 63) grade = "D";
    else if (percentage >= 60) grade = "D-";

    const status = percentage >= 75 ? "Pass" : "Fail";
    return { total, percentage: percentage.toFixed(2), grade, status };
  };

  const groupByClass = (students: Student[], classList: StudentClass[]) => {
    return classList.map(cls => ({
      ...cls,
      students: students.filter(s => s.classId === cls.id),
    }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Panel – Create Class & Add Students</Text>

      {/* Step 1: Create Class */}
      <Text style={styles.sectionTitle}>Create New Class</Text>
      <TextInput style={styles.input} placeholder="Class Name" value={newClassName} onChangeText={setNewClassName} />
      <Button title="Add Class" onPress={createClass} />

      {/* Step 2: Select Class */}
      {classList.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Select Class</Text>
          <FlatList
            data={classList}
            keyExtractor={(item) => item.id}
            horizontal
            renderItem={({ item }) => (
              <View style={{ marginRight: 8 }}>
                <Button
                  title={item.name}
                  color={classId === item.id ? "green" : "gray"}
                  onPress={() => setClassId(item.id)}
                />
              </View>
            )}
          />
        </>
      )}

      {/* Step 3: Student Info */}
      {classId && (
        <>
          <Text style={styles.sectionTitle}>Student Info</Text>
          <TextInput style={styles.input} placeholder="Student Name" value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Roll Number" value={rollNumber} onChangeText={setRollNumber} />
        </>
      )}

      {/* Step 4: Subjects */}
      {name && rollNumber && (
        <>
          <Text style={styles.sectionTitle}>Subjects & Grades</Text>
          <TextInput style={styles.input} placeholder="Subject Name" value={subjectName} onChangeText={setSubjectName} />
          <TextInput style={styles.input} placeholder="Marks" keyboardType="numeric" value={marks} onChangeText={setMarks} />
          <Button title="Add Subject" onPress={addSubject} />

          <FlatList
            style={{ marginVertical: 10 }}
            data={subjects}
            keyExtractor={(item, index) => `${item.name}-${index}`}
            renderItem={({ item }) => <Text>{item.name}: {item.marks}</Text>}
          />

          {/* Live preview of calculated result */}
          {subjects.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Preview Result</Text>
              {subjects.map((s, idx) => (
                <Text key={`preview-${idx}`}>{s.name}: {s.marks}</Text>
              ))}
              {(() => {
                const tempStudent: Student = { id: "preview", name, rollNumber, classId, subjects };
                const result = calculateResult(tempStudent);
                return (
                  <>
                    <Text>Total: {result.total}</Text>
                    <Text>Percentage: {result.percentage}%</Text>
                    <Text>Grade: {result.grade}</Text>
                    <Text>Status: {result.status}</Text>
                  </>
                );
              })()}
            </View>
          )}

          <Button title="Submit Student" onPress={submitStudent} />
        </>
      )}

      {/* Final: All Students grouped by class */}
      <Text style={styles.sectionTitle}>All Students</Text>
      <FlatList
        data={groupByClass(studentList, classList)}
        keyExtractor={(cls) => cls.id}
        renderItem={({ item: cls }) => (
          <View style={styles.classGroup}>
            <Text style={styles.classTitle}>Class: {cls.name}</Text>
            {cls.students.length === 0 ? (
              <Text style={styles.noStudents}>No students yet</Text>
            ) : (
              cls.students.map((student: Student) => {
                const result = calculateResult(student);
                return (
                  <View key={student.id} style={styles.card}>
                    <Text style={styles.cardTitle}>
                      {student.name} ({student.rollNumber})
                    </Text>
                    {student.subjects.map((s, idx) => (
                      <Text key={`${student.id}-s-${idx}`}>
                        {s.name}: {s.marks}
                      </Text>
                    ))}
                    <Text>Total: {result.total}</Text>
                    <Text>Percentage: {result.percentage}%</Text>
                    <Text>Grade: {result.grade}</Text>
                    <Text>Status: {result.status}</Text>
                  </View>
                );
              }))}

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginVertical: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  classGroup: {
    marginBottom: 20,
    padding: 10,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
  },
  classTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  noStudents: {
    fontStyle: "italic",
    color: "#666",
  },
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: "#fff",
  },
  cardTitle: {
    fontWeight: "600",
    marginBottom: 4,
  },
});
