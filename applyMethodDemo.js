//apply method
const studentInfo = {
    student_details: function (qualification,branch) {
        return this.rollNo + " " + this.studentName + " " + qualification + " " + branch;
    }
}
const student = {
    rollNo: 1234,
    studentName : "Harini"
}
console.log(studentInfo.student_details.apply(student, ["B.Tech", "CSE"]));