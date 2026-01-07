//loops in js
//for loop
let i;
for (i = 1; i <= 10; i++){
    console.log("for loop i value is:"+i);
}

//while loop
let j = 1;
while (j <= 10) {
    console.log("while loop i value is:" + j)
    j++;
}

//do-while loop
let k=1;
do {
    console.log("do-while loop i value is:" + k)
    k++;
} while (k <= 10);

//loops in advanced js
//for-each,for in,for of
// these loops are used to get data from iterables(array,object,string,set map)

let pnames = ["realme", "LG", "vivo", "moto", "samsung"]
for (let names of pnames) {
    console.log(names);
}

let empinfo = {
    eid: 1003, ename: "harini", esalary: 75000
}
for (let info in empinfo) {
    console.log(empinfo[info]);
}

let clgname = "vignan";
for (let letter in clgname) {
    console.log(clgname[letter]);
}


