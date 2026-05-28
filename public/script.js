const userForm = document.getElementById("userForm");

const usersDiv = document.getElementById("users");


// FETCH USERS
async function getUsers() {

  const response = await fetch("/users");

  const users = await response.json();

  usersDiv.innerHTML = "";

  users.forEach(user => {

    usersDiv.innerHTML += `
      <div class="user">

        <h3>${user.name}</h3>

        <p>${user.email}</p>

        <button onclick="editUser(${user.id})">
          Edit
        </button>

        <button onclick="deleteUser(${user.id})">
          Delete
        </button>

      </div>
    `;

  });

}

//EDIT USER
async function editUser(id) {
  const newName = prompt("Enter new name:");
  const newEmail = prompt("Enter new email:");

  await fetch(`/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      name: newName,
      email: newEmail
    })

  });

  getUsers();
}


// DELETE USER
async function deleteUser(id) {

  console.log(id);

  await fetch(`/users/${id}`, {

    method: "DELETE"

  });

  getUsers();

}

// ADD USER
userForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value;

  const email = document.getElementById("email").value;

  await fetch("/users", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      name,
      email
    })

  });

  userForm.reset();

  getUsers();

});


// INITIAL LOAD
getUsers();