// =====================================
// Display landing screen
// =====================================

function showStudentList() {

    const mainContent =
        document.getElementById(
            "mainContent"
        );


    mainContent.innerHTML = "";


    // Create Add Student button

    const addButton =
        document.createElement(
            "button"
        );

    addButton.textContent =
        "Add Student";


    addButton.addEventListener(
        "click",
        function() {

            showAddStudentForm();

        }
    );


    mainContent.appendChild(
        addButton
    );


    // Create student list container

    const studentList =
        document.createElement(
            "div"
        );

    studentList.id =
        "studentList";


    mainContent.appendChild(
        studentList
    );


    // Retrieve students from server

    loadStudents();
}



// =====================================
// Retrieve students from server
// =====================================

function loadStudents() {

    const request =
        new XMLHttpRequest();


    request.open(
        "GET",
        "/students"
    );


    request.onload =
        function() {

            if (request.status === 200) {

                const students =
                    JSON.parse(
                        request.responseText
                    );


                displayStudents(
                    students
                );
            }

        };


    request.send();
}



// =====================================
// Display student objects
// =====================================

function displayStudents(students) {

    const studentList =
        document.getElementById(
            "studentList"
        );


    studentList.innerHTML = "";


    for (let i = 0;
         i < students.length;
         i++) {


        const student =
            students[i];


        const studentDiv =
            document.createElement(
                "div"
            );


        studentDiv.className =
            "student";


        const cwid =
            document.createElement(
                "p"
            );

        cwid.textContent =
            "CWID: " +
            student.cwid;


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


        const department =
            document.createElement(
                "p"
            );

        department.className =
            "student-department";

        department.textContent =
            "Department: " +
            student.department;


        studentDiv.appendChild(
            cwid
        );

        studentDiv.appendChild(
            name
        );

        studentDiv.appendChild(
            department
        );


        studentList.appendChild(
            studentDiv
        );
    }
}



// =====================================
// Display Add Student screen
// =====================================

function showAddStudentForm() {

    const mainContent =
        document.getElementById(
            "mainContent"
        );


    mainContent.innerHTML = "";


    const title =
        document.createElement(
            "h2"
        );

    title.textContent =
        "Add Student";


    mainContent.appendChild(
        title
    );


    // CWID

    const cwidRow =
        document.createElement(
            "div"
        );

    cwidRow.className =
        "form-row";


    const cwidLabel =
        document.createElement(
            "label"
        );

    cwidLabel.textContent =
        "CWID:";


    const cwidInput =
        document.createElement(
            "input"
        );

    cwidInput.id =
        "cwid";


    cwidRow.appendChild(
        cwidLabel
    );

    cwidRow.appendChild(
        cwidInput
    );


    // First Name

    const firstNameRow =
        document.createElement(
            "div"
        );

    firstNameRow.className =
        "form-row";


    const firstNameLabel =
        document.createElement(
            "label"
        );

    firstNameLabel.textContent =
        "First Name:";


    const firstNameInput =
        document.createElement(
            "input"
        );

    firstNameInput.id =
        "firstName";


    firstNameRow.appendChild(
        firstNameLabel
    );

    firstNameRow.appendChild(
        firstNameInput
    );


    // Last Name

    const lastNameRow =
        document.createElement(
            "div"
        );

    lastNameRow.className =
        "form-row";


    const lastNameLabel =
        document.createElement(
            "label"
        );

    lastNameLabel.textContent =
        "Last Name:";


    const lastNameInput =
        document.createElement(
            "input"
        );

    lastNameInput.id =
        "lastName";


    lastNameRow.appendChild(
        lastNameLabel
    );

    lastNameRow.appendChild(
        lastNameInput
    );


    // Department

    const departmentRow =
        document.createElement(
            "div"
        );

    departmentRow.className =
        "form-row";


    const departmentLabel =
        document.createElement(
            "label"
        );

    departmentLabel.textContent =
        "Department:";


    const departmentInput =
        document.createElement(
            "input"
        );

    departmentInput.id =
        "department";


    departmentRow.appendChild(
        departmentLabel
    );

    departmentRow.appendChild(
        departmentInput
    );


    // Submit button

    const submitButton =
        document.createElement(
            "button"
        );

    submitButton.textContent =
        "Submit";


    submitButton.addEventListener(
        "click",
        function() {

            addStudent();

        }
    );


    // Cancel button

    const cancelButton =
        document.createElement(
            "button"
        );

    cancelButton.textContent =
        "Cancel";


    cancelButton.addEventListener(
        "click",
        function() {

            showStudentList();

        }
    );


    mainContent.appendChild(
        cwidRow
    );

    mainContent.appendChild(
        firstNameRow
    );

    mainContent.appendChild(
        lastNameRow
    );

    mainContent.appendChild(
        departmentRow
    );

    mainContent.appendChild(
        submitButton
    );

    mainContent.appendChild(
        cancelButton
    );
}



// =====================================
// Insert student into database
// =====================================

function addStudent() {

    const cwid =
        document.getElementById(
            "cwid"
        ).value;


    const firstName =
        document.getElementById(
            "firstName"
        ).value;


    const lastName =
        document.getElementById(
            "lastName"
        ).value;


    const department =
        document.getElementById(
            "department"
        ).value;


    const body =
        "cwid=" +
        encodeURIComponent(cwid) +

        "&firstName=" +
        encodeURIComponent(firstName) +

        "&lastName=" +
        encodeURIComponent(lastName) +

        "&department=" +
        encodeURIComponent(department);


    const request =
        new XMLHttpRequest();


    request.open(
        "POST",
        "/student"
    );


    request.setRequestHeader(
        "Content-Type",
        "application/x-www-form-urlencoded"
    );


    request.onload =
        function() {

            if (request.status === 200) {

                showStudentList();

            }

        };


    request.send(
        body
    );
}



// =====================================
// Initial screen
// =====================================

showStudentList();