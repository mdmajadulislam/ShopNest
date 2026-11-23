//munu button nav show
const menuBtn = document.getElementById("menuBtn");
const menuContiner = document.querySelector(".menu-contier");
//menu box 

menuBtn.addEventListener("click", () => {
    if(!menuContiner.classList.contains("active")){
        menuBtn.innerHTML = `<i class="fa-solid fa-xmark"></i>`
        menuContiner.classList.add("active");
    }else{
        menuBtn.innerHTML = `<i class="fa-solid fa-bars"></i>`;
        menuContiner.classList.remove("active");
    }
});
