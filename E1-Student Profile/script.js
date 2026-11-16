/* variable declarations */
const Name = document.getElementById("studentName");
const age = document.getElementById("studentAge");
const major = document.getElementById("studentMajor");
const country = document.getElementById("studentCountry");
const isStudent = document.getElementById("isStudent");
const isEmployed = document.getElementById("isEmployed");
const submitBtn = document.getElementById("submitBtn");
const resultDiv = document.getElementById("result");

 /* =========print the values on the screen =========*/
 
submitBtn.addEventListener("click", () => {
       if(Name.value.trim()=="" || age.value=="" || major.value=="" || country.value=="") {
        alert("Please fill in all fields.");
        return;
    }else{
        resultDiv.innerHTML = `
            <h2>Student Information</h2>
            <p><strong>Name:</strong> ${Name.value}</p>
            <p><strong>Age:</strong> ${age.value}</p>
            <p><strong>Major:</strong> ${major.value}</p>
            <p><strong>Country:</strong> ${country.value}</p>
            <p><strong>Is Student:</strong> ${isStudent.checked ? "Yes" : "No"}</p>
            <p><strong>Is Employed:</strong> ${isEmployed.checked ? "Yes" : "No"}</p>
            <p><strong>Your Age After 5 Years:</strong> ${parseInt(age.value) + 5}</p>
            <p><strong>How Much Your Age Need To Become 30:</strong> ${30 - parseInt(age.value)}</p>

           
        `;
          /* =========print the values on the console =========*/
    console.log("Student Information:");
    console.log("Name:", Name.value);
    console.log("Age:", age.value);
    console.log("Major:", major.value);
    console.log("Country:", country.value);
    console.log("Is Student:", isStudent.checked ? "Yes" : "No");
    console.log("Is Employed:", isEmployed.checked ? "Yes" : "No");
    console.log("Your Age After 5 Years:", parseInt(age.value) + 5);
    console.log("How Much Your Age Need To Become 30:", 30 - parseInt(age.value));
    }
});

