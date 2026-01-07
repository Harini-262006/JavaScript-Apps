function validate() {
  let uname = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;
  let conpass = document.getElementById("conpass").value;
  let mobile = document.getElementById("mobile").value;
  let dob = document.getElementById("dob").value;
  let qualification = document.getElementById("qualification").value;

  let passRegex = /[a-z][A-Z]/;
  let regexp1 = /[0-9]{10}/;

  if (uname == "") {
    alert("Please enter username");
    return false;
  }

  if (pass == "") {
    alert("Please enter password");
    return false;
  }

  if (pass.length < 8 || pass.length > 12) {
    alert("Password must be between 8 and 12 characters");
    return false;
  }

  if (!passRegex.test(pass)) {
    alert("Password must contain uppercase and lowercase letters");
    return false;
  }

  if (conpass == "") {
    alert("Please confirm password");
    return false;
  }

  if (pass != conpass) {
    alert("Passwords do not match");
    return false;
  }

  if (mobile == "") {
    alert("Please enter mobile number");
    return false;
  }

  if (!mobileRegex.test(mobile)) {
    alert("Enter valid 10-digit mobile number");
    return false;
  }

  if (dob == "") {
    alert("Please select date of birth");
    return false;
  }

  if (qualification == "") {
    alert("Please select qualification");
    return false;
  }

  alert("Registration Successful!");
  return true;
}
