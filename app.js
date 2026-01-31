let name = document.getElementById("name");
let id = document.getElementById("id");

let sem1Table = document.getElementById("semester-1-table");
let sem2Table = document.getElementById("semester-2-table");
let sem3Table = document.getElementById("semester-3-table");
let sem4Table = document.getElementById("semester-4-table");
let sem5Table = document.getElementById("semester-5-table");

let sem1results = document.getElementById("semester-1-results");
let sem2results = document.getElementById("semester-2-results");
let sem3results = document.getElementById("semester-3-results");
let sem4results = document.getElementById("semester-4-results");
let sem5results = document.getElementById("semester-5-results");

let finalPercentage = document.getElementById("percentage");
let grade = document.getElementById("grade");
let remarks = document.getElementById("remarks");

// Students Array
const students = [
    {
        name: "Muhammad Sami Khan",
        id: "2001",
        semesters: {
            1: {
                Math: 84,
                English: 76,
                Physics: 69,
                Chemistry: 81,
                PakistanStudies: 73
            },
            2: {
                Math: 71,
                English: 67,
                Physics: 79,
                Chemistry: 74,
                PakistanStudies: 85
            },
            3: {
                Math: 88,
                English: 91,
                Physics: 75,
                Chemistry: 82,
                PakistanStudies: 89
            },
            4: {
                Math: 66,
                English: 72,
                Physics: 83,
                Chemistry: 77,
                PakistanStudies: 80
            },
            5: {
                Math: 90,
                English: 85,
                Physics: 78,
                Chemistry: 88,
                PakistanStudies: 92
            }
        }
    },

    {
        name: "Hammad Abbasi",
        id: "2002",
        semesters: {
            1: {
                Math: 72,
                English: 81,
                Physics: 68,
                Chemistry: 75,
                PakistanStudies: 79
            },
            2: {
                Math: 86,
                English: 74,
                Physics: 82,
                Chemistry: 70,
                PakistanStudies: 88
            },
            3: {
                Math: 78,
                English: 90,
                Physics: 76,
                Chemistry: 84,
                PakistanStudies: 91
            },
            4: {
                Math: 69,
                English: 73,
                Physics: 80,
                Chemistry: 77,
                PakistanStudies: 85
            },
            5: {
                Math: 92,
                English: 87,
                Physics: 83,
                Chemistry: 89,
                PakistanStudies: 94
            }
        }
    },

    {
        name: "Muhammad Umer Khalid",
        id: "2003",
        semesters: {
            1: {
                Math: 65,
                English: 74,
                Physics: 71,
                Chemistry: 68,
                PakistanStudies: 77
            },
            2: {
                Math: 79,
                English: 82,
                Physics: 75,
                Chemistry: 80,
                PakistanStudies: 84
            },
            3: {
                Math: 88,
                English: 86,
                Physics: 83,
                Chemistry: 85,
                PakistanStudies: 90
            },
            4: {
                Math: 73,
                English: 78,
                Physics: 69,
                Chemistry: 76,
                PakistanStudies: 81
            },
            5: {
                Math: 91,
                English: 89,
                Physics: 87,
                Chemistry: 92,
                PakistanStudies: 95
            }
        }
    },
];

// User Input For Student ID
let stdID = prompt("Enter Student ID:");

// findIndex() is a method which goes through the array one by one and checks a condition. If condition not matches it returns -1.
// Syntax: array.findIndex(item => condition)
let stdIndex = students.findIndex(students => students.id === stdID);

if (stdIndex === -1) {
    alert("Student not found!" + "\nThere are only 3 students. There ID's are 2001, 2002, 2003");
    throw new Error("Invalid Student ID");
}

// Set Name & ID
let setName = students[stdIndex].name;
let setId = students[stdIndex].id;

name.innerHTML = setName;
id.innerHTML = setId;

// Converting Objects To An Array
let semester1Arr = Object.entries(students[stdIndex].semesters[1]);
let semester2Arr = Object.entries(students[stdIndex].semesters[2]);
let semester3Arr = Object.entries(students[stdIndex].semesters[3]);
let semester4Arr = Object.entries(students[stdIndex].semesters[4]);
let semester5Arr = Object.entries(students[stdIndex].semesters[5]);

let totalMarks = 500;

// Obtained Marks Function
const obtMarks = (studentIndex, semesterIndex) => {
    let obtainedMarks = students[studentIndex].semesters[semesterIndex].Math +
        students[studentIndex].semesters[semesterIndex].English +
        students[studentIndex].semesters[semesterIndex].Physics +
        students[studentIndex].semesters[semesterIndex].Chemistry +
        students[studentIndex].semesters[semesterIndex].PakistanStudies;

    return obtainedMarks;
}

// Percentage Function
const percentage = (obtainedMarks, totalMarks) => {
    let per = (obtainedMarks / totalMarks) * 100;
    return per.toFixed(2);
}

// Obtained Marks & Percentages
let obtMarksSem1 = obtMarks(stdIndex, 1);
let percentageSem1 = +percentage(obtMarksSem1, totalMarks);

let obtMarksSem2 = obtMarks(stdIndex, 2);
let percentageSem2 = +percentage(obtMarksSem2, totalMarks);

let obtMarksSem3 = obtMarks(stdIndex, 3);
let percentageSem3 = +percentage(obtMarksSem3, totalMarks);

let obtMarksSem4 = obtMarks(stdIndex, 4);
let percentageSem4 = +percentage(obtMarksSem4, totalMarks);

let obtMarksSem5 = obtMarks(stdIndex, 5);
let percentageSem5 = +percentage(obtMarksSem5, totalMarks);

// Set Semesters HTML Through Map
const sem1HTMLSetThroughMap = () => {
    const returnedArr1 = semester1Arr.map(([subject, marks]) => {
        return `
        <tr>
            <td>${subject}</td>
            <td>${marks}</td>
        </tr>
        `;
    });
    sem1Table.innerHTML = returnedArr1.join("");

    sem1results.innerHTML = `
                <div>Total Marks: ${totalMarks}</div>
                <div>Obtained Marks: ${obtMarksSem1}</div>
                <div>Percentage: ${percentageSem1 + "%"}</div>
    `;
}

const sem2HTMLSetThroughMap = () => {
    const returnedArr2 = semester2Arr.map(([subject, marks]) => {
        return `
        <tr>
            <td>${subject}</td>
            <td>${marks}</td>
        <tr>
        `;
    })
    sem2Table.innerHTML = returnedArr2.join("");

    sem2results.innerHTML = `
                <div>Total Marks: ${totalMarks}</div>
                <div>Obtained Marks: ${obtMarksSem2}</div>
                <div>Percentage: ${percentageSem2 + "%"}</div>
    `;
}

const sem3HTMLSetThroughMap = () => {
    const returnedArr3 = semester3Arr.map(([subject, marks]) => {
        return `
        <tr>
            <td>${subject}</td>
            <td>${marks}</td>
        <tr>
        `;
    })
    sem3Table.innerHTML = returnedArr3.join("");

    sem3results.innerHTML = `
                <div>Total Marks: ${totalMarks}</div>
                <div>Obtained Marks: ${obtMarksSem3}</div>
                <div>Percentage: ${percentageSem3 + "%"}</div>
    `;
}

const sem4HTMLSetThroughMap = () => {
    const returnedArr4 = semester4Arr.map(([subject, marks]) => {
        return `
        <tr>
            <td>${subject}</td>
            <td>${marks}</td>
        <tr>        
        `;
    })
    sem4Table.innerHTML = returnedArr4.join("");

    sem4results.innerHTML = `
                <div>Total Marks: ${totalMarks}</div>
                <div>Obtained Marks: ${obtMarksSem4}</div>
                <div>Percentage: ${percentageSem4 + "%"}</div>
    `;
}

const sem5HTMLSetThroughMap = () => {
    const returnedArr5 = semester5Arr.map(([subject, marks]) => {
        return `
        <tr>
            <td>${subject}</td>
            <td>${marks}</td>
        <tr>         
        `;
    })
    sem5Table.innerHTML = returnedArr5.join("");

    sem5results.innerHTML = `
                <div>Total Marks: ${totalMarks}</div>
                <div>Obtained Marks: ${obtMarksSem5}</div>
                <div>Percentage: ${percentageSem5 + "%"}</div>
    `;
}

sem1HTMLSetThroughMap();
sem2HTMLSetThroughMap();
sem3HTMLSetThroughMap();
sem4HTMLSetThroughMap();
sem5HTMLSetThroughMap();

// Set Main Results Section
const results = () => {
    const fPercentage = (percentageSem1 + percentageSem2 + percentageSem3 + percentageSem4 + percentageSem5) / 5;
    var percent = fPercentage.toFixed(2) + "%";

    let gradeFinal;
    let remarksFinal;
    function getGradeAndRemarks(percentage) {
        if (percentage >= 80) {
            gradeFinal = "A";
            remarksFinal = "Excellent";
        } else if (percentage >= 70) {
            gradeFinal = "B";
            remarksFinal = "Very Good";
        } else if (percentage >= 60) {
            gradeFinal = "C";
            remarksFinal = "Good";
        } else if (percentage >= 50) {
            gradeFinal = "D";
            remarksFinal = "Pass";
        } else {
            gradeFinal = "F";
            remarksFinal = "Fail";
        }

        return { gradeFinal, remarksFinal };
    }
    getGradeAndRemarks(fPercentage);


    finalPercentage.innerHTML = `
            <p>Percentage: ${percent}</p>    
    `;

    grade.innerHTML = `
                <p>Grade: ${gradeFinal}</p>    
        `;

    remarks.innerHTML = `
                <p>Remarks: ${remarksFinal}</p>    
        `;
}
results();