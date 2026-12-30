
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

let attendance = JSON.parse(
    localStorage.getItem("attendance")
) || [];

document.getElementById("date").value =
    new Date().toLocaleDateString("en-CA");

function addStudent() {

    let roll = document.getElementById("roll").value.trim();
    let name = document.getElementById("name").value.trim();

    if (roll === "" || name === "") {
        alert("Please enter all student details");
        return;
    }

    if (students.some(s => s.roll === roll)) {
        alert("Roll number already exists!");
        return;
    }

    students.push({
        roll: roll,
        name: name
    });

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("roll").value = "";
    document.getElementById("name").value = "";

    displayStudents();
    updateDashboard();

    alert("Student added successfully!");
}

function displayStudents() {

    let list = document.getElementById("studentList");
    let search = document.getElementById("search").value.toLowerCase();
    let date = document.getElementById("date").value;

    list.innerHTML = "";

    students.filter(s =>
        s.name.toLowerCase().includes(search) ||
        s.roll.toLowerCase().includes(search)
    ).forEach(student => {

        let existing = attendance.find(a =>
            a.roll === student.roll && a.date === date
        );

        let status = existing ? existing.status : "";

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.roll}</td>
            <td>${student.name}</td>
            <td>
                <select id="status-${student.roll}">
                    <option value="">Select</option>
                    <option value="Present"
                        ${status === "Present" ? "selected" : ""}>
                        Present
                    </option>
                    <option value="Absent"
                        ${status === "Absent" ? "selected" : ""}>
                        Absent
                    </option>
                </select>
            </td>
        `;

        list.appendChild(row);
    });
}

function saveAttendance() {

    let date = document.getElementById("date").value;

    if (!date) {
        alert("Please select a date");
        return;
    }

    for (let student of students) {

        let select = document.getElementById(
            "status-" + student.roll
        );

        if (!select) continue;

        if (!select.value) {
            alert("Please mark attendance for every student");
            return;
        }
    }

    students.forEach(student => {

        let status = document.getElementById(
            "status-" + student.roll
        ).value;

        attendance = attendance.filter(a =>
            !(a.roll === student.roll && a.date === date)
        );

        attendance.push({
            date: date,
            roll: student.roll,
            name: student.name,
            status: status
        });
    });

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendance)
    );

    updateDashboard();
    showRecords();

    alert("Attendance saved successfully!");
}

function updateDashboard() {

    let date = document.getElementById("date").value;

    let today = attendance.filter(a => a.date === date);

    let present = today.filter(
        a => a.status === "Present"
    ).length;

    let absent = today.filter(
        a => a.status === "Absent"
    ).length;

    document.getElementById("total").innerText = students.length;
    document.getElementById("present").innerText = present;
    document.getElementById("absent").innerText = absent;
}

function showRecords() {

    let records = document.getElementById("records");

    records.innerHTML = "";

    attendance.forEach(a => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${a.date}</td>
            <td>${a.roll}</td>
            <td>${a.name}</td>
            <td style="color:${a.status === "Present" ? "green" : "red"}">
                ${a.status}
            </td>
        `;

        records.appendChild(row);
    });
}

document.getElementById("date").addEventListener(
    "change",
    function() {
        displayStudents();
        updateDashboard();
    }
);

displayStudents();
updateDashboard();
showRecords();
