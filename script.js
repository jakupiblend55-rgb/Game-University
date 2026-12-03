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




const passInput = document.getElementById("passInput");
const toggleEye = document.getElementById("toggleEye");

toggleEye.onclick = function () {
  if (passInput.type === "password") {
    passInput.type = "text";
    toggleEye.className = "fa-solid fa-eye";
  } else {
    passInput.type = "password";
    toggleEye.className = "fa-solid fa-eye-slash";
  }
};