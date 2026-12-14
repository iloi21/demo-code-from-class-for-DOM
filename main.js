// =====================================
// Get student list from server
// =====================================

function loadStudents() {

    const request =
        new XMLHttpRequest();


    request.open(
        "GET",
        "/students"
    );


    request.onload = function() {

        if (request.status === 200) {

            // Convert JSON string into
            // JavaScript objects

            const students =
                JSON.parse(
                    request.responseText
                );


            displayStudents(students);
        }

    };


    request.send();
}



// =====================================
// Display students
// =====================================

function displayStudents(students) {

    const studentList =
        document.getElementById(
            "studentList"
        );


    // Remove existing elements

    studentList.innerHTML = "";


    // Create DOM elements for students

    for (let i = 0;
         i < students.length;
         i++) {

        const student =
            students[i];


        // Create container

        const studentDiv =
            document.createElement(
                "div"
            );

        studentDiv.className =
            "student";


        // Create CWID

        const cwid =
            document.createElement(
                "p"
            );

        cwid.textContent =
            "CWID: " +
            student.cwid;


        // Create student name

        const name =
            document.createElement(
                "p"
            );

        name.className =
            "student-name";

        name.textContent =
            student.firstName +
            " " +
            student.lastName;


        // Create department

        const department =
            document.createElement(
                "p"
            );

        department.className =
            "student-department";

        department.textContent =
            "Department: " +
            student.department;


        // Add elements to student div

        studentDiv.appendChild(cwid);

        studentDiv.appendChild(name);

        studentDiv.appendChild(
            department
        );


        // Add student div to page

        studentList.appendChild(
            studentDiv
        );

    }

}



// =====================================
// Add Student button
// =====================================

const addButton =
    document.getElementById(
        "addButton"
    );


addButton.addEventListener(
    "click",
    function() {

        alert(
            "Add Student clicked"
        );

    }
);



// =====================================
// Load students when page loads
// =====================================

loadStudents();