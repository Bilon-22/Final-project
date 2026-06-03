// Greeting

const greeting = document.querySelector("#greeting");

let hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good Morning!";
}
else if (hour < 18) {
    greeting.textContent = "Good Afternoon!";
}
else {
    greeting.textContent = "Good Evening!";
}


// Photography Gallery

const hobbies = [
    "Sunset Photography",
    "Flower Photography",
    "Cherry Blossom Walks",
    "Spring Gardens",
    "Night Photography",
    "Nature Exploration"
];

const images = [
    "images/sunset-sea.jpg",
    "images/flower-field.jpg",
    "images/cherry-day.jpg",
    "images/spring-flowers.jpg",
    "images/cherry-night.jpg",
    "images/purple-cherry.jpg"
];

let currentIndex = 0;

const galleryImage =
document.querySelector("#galleryImage");

const galleryTitle =
document.querySelector("#galleryTitle");

const nextBtn =
document.querySelector("#nextBtn");

const prevBtn =
document.querySelector("#prevBtn");

nextBtn.addEventListener("click", function(){

    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    galleryImage.src = images[currentIndex];

    galleryTitle.textContent =
    hobbies[currentIndex];

});

prevBtn.addEventListener("click", function(){

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    galleryImage.src = images[currentIndex];

    galleryTitle.textContent =
    hobbies[currentIndex];

});
// Dark Mode

const darkModeBtn = document.querySelector("#darkModeBtn");

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

});


// Contact Button

const contactBtn = document.querySelector("#contactBtn");

contactBtn.addEventListener("click", function () {

    alert("Thank you for visiting my portfolio!");

});
console.log("Welcome to Bilon's Portfolio");