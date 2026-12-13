const slides = document.querySelectorAll(".slide");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const dots = document.querySelectorAll(".dot");
let currentIndex = 0;
function showSlide(index){
    slides.forEach(slide =>{
        slide.classList.remove("active");
    });
    dots.forEach(dot =>{
        dot.classList.remove("active");
    });
    slides[index].classList.add("active");
    dots[index].classList.add("active");
}
function nextSlide(){
    currentIndex++;
    if(currentIndex >= slides.length){
        currentIndex = 0
    }
    showSlide(currentIndex);
}
function prevSlide(){
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = slides.length - 1;
    }
    showSlide(currentIndex);
}
nextButton.addEventListener("click", nextSlide);
prevButton.addEventListener("click", prevSlide);
dots.forEach(dot => {
    dot.addEventListener("click", function(){
        currentIndex = Number(this.dataset.index);
        showSlide(currentIndex);
    });
});

const subscribeBtn = document.getElementById("subscribeBtn");

subscribeBtn.addEventListener("click", function() {
    subscribeBtn.textContent = "Subscribed!";
    subscribeBtn.style.backgroundColor = "#22c55e";
    subscribeBtn.style.color = "white";
    subscribeBtn.disabled = true;
});

const termsPopup = document.getElementById("termsPopup");
const acceptTerms = document.getElementById("acceptTerms");
const declineTerms = document.getElementById("declineTerms");
if (termsPopup) {
    if (localStorage.getItem("termsAccepted") === "true") {
        termsPopup.style.display = "none";
    }
    acceptTerms.addEventListener("click", function() {
        localStorage.setItem("termsAccepted", "true");
        termsPopup.style.display = "none";
    });
    declineTerms.addEventListener("click", function() {
        alert("You must accept the Terms & Conditions to continue.");
    });
}