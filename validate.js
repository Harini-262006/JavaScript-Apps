function validate() {
  let uname = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;
  let cnfrmpaswd = document.getElementById("conpass").value;
    let mobno = document.getElementsById("mobile").value;
   let regexp = /[a-z][A-Z]/;
   let regexp1 = /[0-9]{10}/;
    let mailid = document.getElementsById("mail").value;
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

  if (!regexp.test(pass)) {
    alert("Password must contain both uppercase and lowercase letters");
    return false;
  }

  if (cnfrmpaswd == "") {
    alert("Please re-enter password");
    return false;
  }

  if (pass != cnfrmpaswd) {
    alert("Passwords should match");
    return false;
    }
    if (mobno == "") {
      alert("Please enter Mob No.");
      return false;
    }
    if (!regexp1.test(mobno)) {
      alert("enter valid mobile number with 10 digits");
      return false;
    }
    if (mailid == "") {
      alert("Enter Email id");
      return false;
    }
    if (!mailid.includes(".com")) {
      alert("Enter valid email");
      return false;
    }

  return true;
}
