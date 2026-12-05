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

async function randomUser() {
    const button = document.getElementById("random-user");
    const message = document.getElementById("message");

    button.disabled = true;
    button.innerText = "Loading...";
    message.innerText = "";

    try {
        const response = await fetch("https://randomuser.me/api/?inc=name,gender,picture&noinfo");
        if (!response.ok) {
            throw new Error("Request failed");
        }
        const data = await response.json();
        const user = data.results[0];
        const fullName = user.name.first + " " + user.name.last;
        const gender = user.gender.charAt(0).toUpperCase() + user.gender.slice(1);

        document.getElementById("profile-name").innerText = fullName;
        document.getElementById("profile-image").src = user.picture.large;
        document.getElementById("profile-image").alt = "Portrait of " + fullName;
        document.getElementById("profile-gender").innerText = gender;
    } catch (error) {
        message.innerText = "Could not load a user. Please try again.";
    }

    button.disabled = false;
    button.innerText = "Random user";
}