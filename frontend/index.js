const users = [
    { name: "Jane Smith", gender: "Female", image: "jane.png" },
    { name: "John Doe", gender: "Male", image: "john.png" }
];

const profileImage = document.querySelector("#profile-image");
const profileName = document.querySelector("#profile-name");
const profileGender = document.querySelector("#profile-gender");
const userCount = document.querySelector("#user-count");
let currentUser = 0;

function showUser(index) {
    const user = users[index];
    currentUser = index;
    profileImage.src = user.image;
    profileImage.alt = `Illustrated portrait of ${user.name}`;
    profileName.textContent = user.name;
    profileGender.textContent = user.gender;
    userCount.textContent = `${index + 1} of ${users.length}`;
}

document.querySelector("#toggle-user").addEventListener("click", () => {
    showUser((currentUser + 1) % users.length);
});

document.querySelector("#random-user").addEventListener("click", () => {
    let randomIndex = Math.floor(Math.random() * users.length);
    if (randomIndex === currentUser) {
        randomIndex = (randomIndex + 1) % users.length;
    }
    showUser(randomIndex);
});