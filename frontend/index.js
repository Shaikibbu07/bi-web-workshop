const users = [
    { name: "Jane", gender: "Female", image: "jane.png" },
    { name: "John", gender: "Male", image: "john.png" }
];

const profileImage = document.querySelector("#profile-image");
const profileName = document.querySelector("#profile-name");
const profileGender = document.querySelector("#profile-gender");
const toggleUserButton = document.querySelector("#toggle-user");
const randomUserButton = document.querySelector("#random-user");
let activeUserIndex = 0;

function showUser(index) {
    const user = users[index];
    activeUserIndex = index;
    profileImage.src = user.image;
    profileImage.alt = `Illustrated portrait of ${user.name}`;
    profileName.textContent = user.name;
    profileGender.textContent = user.gender;
}

function toggleUser() {
    showUser((activeUserIndex + 1) % users.length);
}

function showRandomUser() {
    const availableIndexes = users
        .map((user, index) => index)
        .filter(index => index !== activeUserIndex);
    const randomIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
    showUser(randomIndex);
}

toggleUserButton.addEventListener("click", toggleUser);
randomUserButton.addEventListener("click", showRandomUser);