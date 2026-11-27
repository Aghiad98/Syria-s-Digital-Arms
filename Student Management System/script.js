/* variables */
const numberOfStudents = document.querySelector(".numberOfStudents") ;

const addBtn = document.querySelector("header .Add") ;

const studentName=document.querySelector("#name") ;

const studentEmail = document.querySelector("#email") ;

const rate = document.querySelector("#rate") ;

const addNewName = document.querySelector("#addNewName") ;

const search = document.querySelector("#search") ;

const sort = document.querySelector("#sort")

const success = document.querySelector("#success");

const students = document.querySelector(".students_table")

const form = document.querySelector(".section1");

const rateForStudent = document.querySelector(".rate");

const deleteStu = document.querySelector(".delete");


/* number of students */


/* Add new name */
let studentsData = [];

let isEditing = false;
let currentStudentId = null;

function AddNew() {

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const nameValue = studentName.value.trim();
        const emailValue = studentEmail.value.trim();
        const rateValue = Number(rate.value);

        if (isEditing) {

            
            studentsData = studentsData.map(item => {

                if (item.id === currentStudentId) {

                    return {
                        ...item,
                        name: nameValue,
                        email: emailValue,
                        Rate: rateValue
                    };

                }

                return item;

            });

          
            isEditing = false;
            currentStudentId = null;

            addNewName.textContent = "إضافة";

        } else {

         
            const newStudent = {
                id: studentsData.length > 0
                    ? Math.max(...studentsData.map(item => item.id)) + 1
                    : 1,
                name: nameValue,
                email: emailValue,
                Rate: rateValue
            };

            studentsData.push(newStudent);

        }

        
        form.reset();

    
        renderStudents();

    });

}

AddNew();



function showAdded(){
    addBtn.addEventListener("click" ,()=>{
         form.classList.toggle("show");
    })
}

showAdded()



getData()
      
        function drawItem(data){
          
         
            data.forEach(item=>{
                students.innerHTML+=`
                <tr>
                <td> ${item.id}</td>

                <td>${item.name}</td>
                
                <td>${item.email}</td>
                <td class="${item.Rate < 60 ? 'fail' : 'success'}">${item.Rate}%</td>
                <td>
                <button class="delete" data-id="${item.id}">حذف</button>
                <button class="edit" data-id="${item.id}">تعديل</button>
                </td>
              
                </tr>
                `
            })
         countStudents()
        }
 
async function getData (){
    try{
        const response = await fetch('./data/db.json');
        if(!response.ok){
            throw new Error ("Http error" + response.status)
        }
        const data = await response.json()
        studentsData = data.students;
        drawItem(studentsData);
        
     

        
        return data
    }catch(err){
        console.log(err.message)
    }
    
}
function searching(){
    search.addEventListener("input", () => {
        const searchValue = search.value.trim().toLowerCase();
        const filteredStudents=studentsData.filter(item=>
            item.name.toLowerCase().includes(searchValue)
        )
        students.innerHTML="";

        if(filteredStudents.length===0){
            students.innerHTML=`
            <tr>
            <td colspan="5">لايوجد طالب بهذا الاسم</td>
            </tr>`;
            return
        }
        drawItem(filteredStudents);
    })
   
}

searching()

function renderStudents(){
   
        let filteredStudents = [...studentsData];

          if (success.checked) {
        filteredStudents = filteredStudents.filter(item => {
            return Number(item.Rate) >= 60;
        });
    }

        if (sort.value === "name") {

        filteredStudents.sort((a, b) => {
            return a.name.localeCompare(b.name);
        });

          } else if (sort.value === "mark") {

        filteredStudents.sort((a, b) => {
            return Number(b.Rate) - Number(a.Rate);
        });

    }

     students.innerHTML = "";
    drawItem(filteredStudents);
    countStudents();
}
sort.addEventListener("change", renderStudents);
success.addEventListener("change", renderStudents);

function deleteStudent(){
    students.addEventListener("click",(event)=>{
        if(event.target.classList.contains("delete")){
            if(confirm("do you want to delete")){

                const studentId = Number(event.target.dataset.id);
                studentsData=studentsData.filter(item=>{
                    return item.id !== studentId
                })
                renderStudents()
           
            }else{
                return
            }
        }
    })
}
deleteStudent()


function editStudent() {

    students.addEventListener("click", (event) => {

        if (event.target.classList.contains("edit")) {

            const studentId = Number(event.target.dataset.id);

            const student = studentsData.find(item => {
                return item.id === studentId;
            });

            if (!student) return;

          
            studentName.value = student.name;
           
            studentEmail.value = student.email;
            rate.value = student.Rate;

            // Enter edit mode
            isEditing = true;
            currentStudentId = studentId;

            // Change button text
            addNewName.textContent = "تعديل";

            // Show the form
            form.classList.add("show");

              renderStudents()
             
        }

    });

}

editStudent();


function countStudents() {
    numberOfStudents.textContent = studentsData.length;
}

