const API_URL = '/api/students';

//DOM Elements
const studentForm = document.getElementById ('studentForm');
const loadStudentsBtn = document.getElementById('loadStudents');
const studentList = document.getElementById('studentList');

// handle form submissiom for both adding and editing
studentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const course = document.getElementById('course').value;
    const email = document.getElementById('email').value;
    const student = {name, age, course, email};
    const studentId = studentForm.getAttribute('data-id');

    try{
        const url = studentId ? `${API_URL}/${studentId}` : API_URL;
        const method = studentId ? 'PUT' : 'POST';
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(student),
        });
        if (response.ok) {
            loadStudents();
            studentForm.reset();
        } else {
            console.error('Failed to add student');
        }
    } catch (error) {
        console.error('Error:', error)
    }
});

// load students
loadStudentsBtn.addEventListener('click', loadStudents);
async function loadStudents() {
    try{
        const response = await fetch(API_URL);
        if(response.ok) {
            const students = await response.json();
            renderStudentList(students);
        } else{
            console.error('Failed to load students');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// display students
function renderStudentList(students) {
    studentList.innerHTML = '';
    students.forEach(student => {
        const studentItem = document.createElement('div');
        studentItem.classList.add('student-item');
        studentItem.innerHTML = `
            <div class="student-name">${student.name}</div>
            <div class="student-age">${student.age} years old</div>
            <div class="student-course">Course: ${student.course}</div>
            <div class="student-email">Email: ${student.email}</div>
            <div class="student-actions">
                <button class="edit" data-id="${student._id}">Edit</button>
                <button class="delete" data-id="${student._id}">Delete</button>
            </div>
        `;
        studentList.appendChild(studentItem);
    });
}

// delete student
studentList.addEventListener('click', async (e) => {
    if (e.target.classList.contains('delete')) {
        const studentId = e.target.getAttribute('data-id');
        try {
            const response = await fetch(`${API_URL}/${studentId}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                loadStudents();
            } else {
                console.error('Failed to delete student');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    }
});

// edit student
studentList.addEventListener('click', async (e) => {
    if (e.target.classList.contains('edit')) {
        const studentId = e.target.getAttribute('data-id');
        const student = await getStudentById(studentId);
        if (student) {
            populateForm(student);
        }
    }
});
async function getStudentById(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if (response.ok) {
            return await response.json();
        } else {
            console.error('Failed to fetch student');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// load student data into form for editing
function populateForm(student) {
    document.getElementById('name').value = student.name;
    document.getElementById('age').value = student.age;
    document.getElementById('course').value = student.course;
    document.getElementById('email').value = student.email;
    studentForm.setAttribute('data-id', student._id);
}

// load students on initial page load
window.onload = loadStudents;