// Update paragraph text
document.getElementById("demo").innerHTML =
  "It is one of the Vignan's branches. It is located in Vadlamudi.";

document.getElementById("demo").setAttribute("class", "democlass");

// Change heading color
document.getElementById("simple").style.color = "red";

// Create and add heading
const h2 = document.createElement("h2");
h2.innerText = "Welcome To CSE";
document.body.appendChild(h2);

// Button click function
function showName() {
  const name = document.getElementById("username").value;
  document.getElementById("output").innerHTML = "Hello, " + name + " 👋";
}

// Department list
const departments = ["CSE", "ECE", "EEE", "MECH"];
const list = document.getElementById("deptList");

departments.forEach((dept) => {
  const li = document.createElement("li");
  li.innerText = dept;
  list.appendChild(li);
});

// Image
const img = document.createElement("img");
img.src = "https://www.vignan.ac.in/images/logo.png";
img.style.width = "180px";
img.style.marginTop = "15px";
document.body.appendChild(img);

// Horizontal line
document.body.appendChild(document.createElement("hr"));

// Checkbox
const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.id = "agree";

const label = document.createElement("label");
label.innerText = " I agree to the terms";
label.htmlFor = "agree";

document.body.appendChild(checkbox);
document.body.appendChild(label);

// Dropdown
const select = document.createElement("select");
["Select Year", "1st Year", "2nd Year", "3rd Year", "4th Year"].forEach(
  (year) => {
    const option = document.createElement("option");
    option.innerText = year;
    select.appendChild(option);
  }
);

document.body.appendChild(document.createElement("br"));
document.body.appendChild(select);

// Table
const table = document.createElement("table");

const headerRow = table.insertRow();
headerRow.insertCell().innerText = "Roll No";
headerRow.insertCell().innerText = "Name";
headerRow.insertCell().innerText = "Branch";

const dataRow = table.insertRow();
dataRow.insertCell().innerText = "101";
dataRow.insertCell().innerText = "Harini";
dataRow.insertCell().innerText = "CSE";

document.body.appendChild(table);

// Background color button
const bgBtn = document.createElement("button");
bgBtn.innerText = "Change Background";
bgBtn.onclick = () => {
  document.body.style.backgroundColor = "#f0f8ff";
};
document.body.appendChild(bgBtn);

// Footer
const footer = document.createElement("footer");
footer.innerHTML = "© 2025 Vignan University";
document.body.appendChild(footer);
