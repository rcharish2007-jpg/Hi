document.getElementById("studentForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let department = document.getElementById("department").value.trim();
    let course = document.getElementById("course").value;
    let dob = document.getElementById("dob").value;

    /* Mandatory Field Validation */
    if(name=="" || email=="" || mobile=="" || department=="" || course==""){
        alert("Please fill all mandatory fields");
        return;
    }

    /* Email Validation */
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        alert("Invalid Email Format");
        return;
    }

    /* Mobile Validation */
    let mobilePattern = /^[0-9]{10}$/;

    if(!mobile.match(mobilePattern)){
        alert("Mobile number must be exactly 10 digits");
        return;
    }

    /* Age Validation */
    let birthDate = new Date(dob);
    let today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();

    if(age < 18){
        alert("Age must be greater than 18");
        return;
    }

    /* Insert Data into Table */
    let table = document.getElementById("studentTable")
                .getElementsByTagName("tbody")[0];

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = course;
    row.insertCell(2).innerHTML = department;

    alert("Registration Successful");

    /* Reset Form */
    document.getElementById("studentForm").reset();

});