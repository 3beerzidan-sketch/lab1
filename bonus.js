import {students} from "./data.js";
import withStatus from "./report.js";
const updateStatus = withStatus(students);
for (const student of updateStatus){
    console.log(`${student.name}: ${student.status}`);
}
console.log(students[0].status);