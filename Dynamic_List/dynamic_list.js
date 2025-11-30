function addPerson() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let country = document.getElementById("country").value;

    if (name === "" || age === "" || country === "") {
        alert("Please fill all fields!");
        return;
    }

    let tableBody = document.querySelector("#personTable tbody");

    let row = `
        <tr>
            <td>${name}</td>
            <td>${age}</td>
            <td>${country}</td>
        </tr>
    `;

    tableBody.innerHTML += row;

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("country").value = "";
}

function searchPerson() {
    let input = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("#personTable tbody tr");

    rows.forEach(row => {
        let name = row.children[0].textContent.toLowerCase();

        if (name.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}