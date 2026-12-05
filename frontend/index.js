const users = [
    { name: "Jane Smith", gender: "Female", image: "jane.png" },
    { name: "John Doe", gender: "Male", image: "john.png" }
];

var curid = 0;

function toggleUser() {
    if (curid === 0) {
        curid = 1;
    } else {
        curid = 0;
    }
    const userName = document.getElementById("profile-name");
    userName.innerText = users[curid].name;
    const userImage = document.getElementById("profile-image");
    userImage.src = users[curid].image;
    userImage.alt = "Illustrated portrait of " + users[curid].name;
    const userGender = document.getElementById("profile-gender");
    userGender.innerText = users[curid].gender;
}

function randomUser() {
    curid = Math.floor(Math.random() * users.length);
    const userName = document.getElementById("profile-name");
    userName.innerText = users[curid].name;
    const userImage = document.getElementById("profile-image");
    userImage.src = users[curid].image;
    userImage.alt = "Illustrated portrait of " + users[curid].name;
    const userGender = document.getElementById("profile-gender");
    userGender.innerText = users[curid].gender;
}