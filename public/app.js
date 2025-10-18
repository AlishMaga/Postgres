// public/app.js
const memberList = document.getElementById("member-list");
const addForm = document.getElementById("add-form");
const updateForm = document.getElementById("update-form");

const librarianList = document.getElementById("librarian-list");
const updateEmail = document.getElementById("update-email");
const add_form_librarian = document.getElementById("add-form-librarian");

const authorList = document.getElementById("author-list");
const addAuthor = document.getElementById("add-author");

// Load all members
async function loadMembers() {
  memberList.innerHTML = "";
  const res = await fetch("/api/members");
  const members = await res.json();

  members.forEach((member) => {
    const li = document.createElement("li");
    li.textContent = `${member.member_id} - ${member.name} - ${member.phone}`;

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑️ Delete";
    delBtn.onclick = async () => {
      await fetch(`/api/members/${member.member_id}`, { method: "DELETE" });
      loadMembers();
    };

    li.appendChild(delBtn);
    memberList.appendChild(li);
  });
}

// Add new member
addForm.onsubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData(addForm);
  const data = Object.fromEntries(formData);

  await fetch("/api/members", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  addForm.reset();
  loadMembers();
};

// Update phone number
updateForm.onsubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData(updateForm);
  const data = Object.fromEntries(formData);
  const { member_id, phone } = data;

  await fetch(`/api/members/${member_id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });

  updateForm.reset();
  loadMembers();
};

// Load initial data
loadMembers();

function toggleList(listId, button) {
  const list = document.getElementById(listId);

  if (list.classList.contains("show")) {
    // Hide the list
    list.classList.remove("show");
    button.classList.remove("active");
    button.innerHTML = "Show " + getListName(listId);
  } else {
    // Show the list
    list.classList.add("show");
    button.classList.add("active");
    button.innerHTML = "Hide " + getListName(listId);
  }
}

function getListName(listId) {
  const names = {
    "member-list": "Member List",
    "librarian-list": "Librarian List",
    "author-list": "Author List",
  };
  return names[listId] || "List";
}
