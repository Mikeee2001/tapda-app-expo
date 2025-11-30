// import React from "react";
// import { Button } from "react-native";
// import * as Print from "expo-print";
// import * as Sharing from "expo-sharing";
// import { Student } from "./types";

// export default function StudentReport({ student }: { student: Student }) {
//   const generatePDF = async () => {
//     const total = student.subjects.reduce((sum, s) => sum + s.marks, 0);
//     const percentage = (total / (student.subjects.length * 100)) * 100;
//     const grade =
//       percentage >= 90 ? "A+" :
//       percentage >= 80 ? "A" :
//       percentage >= 70 ? "B" :
//       percentage >= 60 ? "C" : "F";
//     const passFail = percentage >= 60 ? "Pass" : "Fail";

//     const html = `
//       <html>
//         <body style="font-family: Arial; padding: 20px;">
//           <h1>Grade Report</h1>
//           <p><strong>Name:</strong> ${student.name}</p>
//           <p><strong>Roll No:</strong> ${student.rollNumber}</p>
//           <p><strong>Class:</strong> ${student.classId}</p>
//           <table border="1" style="border-collapse: collapse; width: 100%;">
//             <tr><th>Subject</th><th>Marks</th></tr>
//             ${student.subjects.map(s => `<tr><td>${s.name}</td><td>${s.marks}</td></tr>`).join("")}
//           </table>
//           <p><strong>Total:</strong> ${total}</p>
//           <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
//           <p><strong>Grade:</strong> ${grade}</p>
//           <p><strong>Status:</strong> ${passFail}</p>
//           <br/>
//           <p>__________________________</p>
//           <p>Teacher Signature</p>
//         </body>
//       </html>
//     `;

//     const { uri } = await Print.printToFileAsync({ html });
//     await Sharing.shareAsync(uri);
//   };

//   return React.createElement(Button, { title: "Print Grade", onPress: generatePDF });
// }
