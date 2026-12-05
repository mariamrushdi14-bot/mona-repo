let students = [
    {
        name: "منى هانى سامي",
        id: "1",
        average: 45
    }
];

const form = document.getElementById("studentForm");

const studentsTable = document.getElementById("studentsTable");

const resultsTable = document.getElementById("resultsTable");


displayStudents();
displayResults();


form.addEventListener("submit", function (event) {

    event.preventDefault();

    let id = document.getElementById("studentId").value;

    let average = Number(document.getElementById("average").value);

    if (id.trim() === "" || average < 0 || average > 100 || !Number.isFinite(average)) {

        alert("من فضلك أدخل بيانات صحيحة");

        return;
    }

    if (students.some(student => student.id === id)) {

        alert("رقم الطالب موجود بالفعل");

        return;
    }

    let student = {
        name: "طالب جديد",
        id: id,
        average: average
    };

    students.push(student);

    displayStudents();

    displayResults();

    form.reset();

});


function displayStudents() {

    studentsTable.innerHTML = "";

    students.forEach(student => {

        studentsTable.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.id}</td>
                <td>${student.average}</td>
            </tr>
        `;

    });

}


function displayResults() {

    resultsTable.innerHTML = "";

    let strugglingStudents = students.filter(student =>
        student.average >= 40 && student.average < 50
    );

    strugglingStudents.forEach(student => {

        let newAverage = Math.min(student.average + 5, 50);

        resultsTable.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.id}</td>
                <td>${student.average}</td>
                <td>${newAverage}</td>
            </tr>
        `;

    });

}