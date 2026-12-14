let editMode = false;


// =====================================
// Display landing screen
// =====================================

function showStudentList() {

    editMode = false;

    const mainContent =
        document.getElementById(
            "mainContent"
        );


    mainContent.innerHTML = "";


    // Add Student button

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


    // Edit button

    const editButton =
        document.createElement(
            "button"
        );

    editButton.id =
        "editButton";

    editButton.textContent =
        "Edit";


    editButton.addEventListener(
        "click",
        function() {

            enterEditMode();

        }
    );


    mainContent.appendChild(
        addButton
    );

    mainContent.appendChild(
        editButton
    );


    // Student list container

    const studentList =
        document.createElement(
            "div"
        );

    studentList.id =
        "studentList";


    mainContent.appendChild(
        studentList
    );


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
// Display students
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


        studentDiv.setAttribute(
            "data-cwid",
            student.cwid
        );


        // Checkbox

        if (editMode === true) {

            const checkBox =
                document.createElement(
                    "input"
                );

            checkBox.type =
                "checkbox";

            checkBox.className =
                "delete-checkbox";

            checkBox.value =
                student.cwid;


            studentDiv.appendChild(
                checkBox
            );
        }


        // CWID

        const cwid =
            document.createElement(
                "p"
            );

        cwid.textContent =
            "CWID: " +
            student.cwid;


        // Name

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


        // Department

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
// Enter edit mode
// =====================================

function enterEditMode() {

    editMode = true;


    const editButton =
        document.getElementById(
            "editButton"
        );


    editButton.textContent =
        "Delete";


    editButton.onclick =
        function() {

            deleteStudents();

        };


    loadStudents();
}



// =====================================
// Delete selected students
// =====================================

function deleteStudents() {

    const checkBoxes =
        document.querySelectorAll(
            ".delete-checkbox"
        );


    for (let i = 0;
         i < checkBoxes.length;
         i++) {


        if (checkBoxes[i].checked === true) {

            deleteStudent(
                checkBoxes[i].value
            );

        }
    }
}



// =====================================
// Delete one student
// =====================================

function deleteStudent(cwid) {

    const request =
        new XMLHttpRequest();


    request.open(
        "DELETE",
        "/student?cwid=" +
        encodeURIComponent(cwid)
    );


    request.onload =
        function() {

            if (request.status === 200) {

                showStudentList();

            }

        };


    request.send();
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
// Add student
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