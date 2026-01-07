// this keyword - which is used represent current object
const empInfo = {
    fname: "Harini",
    lname: "Kamineni",
    emp_details: function (){
        return this.fname + " " + this.lname;
    }
}
console.log(empInfo.fname);
console.log(empInfo.emp_details());