
const API_URL = "/api/employees";

const form = document.getElementById("employeeForm");
const employeeIdInput = document.getElementById("employeeId");
const tableBody = document.getElementById("employeeTableBody");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const message = document.getElementById("message");

async function loadEmployees() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load employees");
        }

        const employees = await response.json();
        tableBody.replaceChildren();

        employees.forEach(employee => {
            const row = document.createElement("tr");

            [
                employee.id,
                employee.firstName,
                employee.lastName,
                employee.email,
                employee.department,
                employee.salary
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actions = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editEmployee(employee));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.style.background = "#c62828";
            deleteButton.addEventListener("click", () => deleteEmployee(employee.id));

            actions.append(editButton, deleteButton);
            row.appendChild(actions);
            tableBody.appendChild(row);
        });
    } catch (error) {
        message.textContent = error.message;
    }
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    const id = employeeIdInput.value;

    const employee = {
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value.trim(),
        salary: Number(document.getElementById("salary").value)
    };

    try {
        const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
            method: id ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employee)
        });

        if (!response.ok) {
            throw new Error("Unable to save employee");
        }

        message.textContent = id
            ? "Employee updated successfully!"
            : "Employee added successfully!";

        form.reset();
        employeeIdInput.value = "";
        submitBtn.textContent = "Add Employee";
        cancelBtn.hidden = true;

        await loadEmployees();
    } catch (error) {
        message.textContent = error.message;
    }
});

function editEmployee(employee) {
    employeeIdInput.value = employee.id;
    document.getElementById("firstName").value = employee.firstName;
    document.getElementById("lastName").value = employee.lastName;
    document.getElementById("email").value = employee.email;
    document.getElementById("department").value = employee.department;
    document.getElementById("salary").value = employee.salary;

    submitBtn.textContent = "Update Employee";
    cancelBtn.hidden = false;
    message.textContent = `Editing employee ID ${employee.id}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

cancelBtn.addEventListener("click", () => {
    form.reset();
    employeeIdInput.value = "";
    submitBtn.textContent = "Add Employee";
    cancelBtn.hidden = true;
    message.textContent = "";
});

async function deleteEmployee(id) {
    if (!confirm(`Delete employee ID ${id}?`)) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete employee");
        }

        message.textContent = "Employee deleted successfully!";
        await loadEmployees();
    } catch (error) {
        message.textContent = error.message;
    }
}

loadEmployees();
