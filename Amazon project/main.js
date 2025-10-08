let show_user = document.querySelector(".show-user");
let show_cond_user = document.querySelector(".show-cond-user");
const black = document.querySelector(".black");


let Alert = document.querySelector(".alert");

let slides = document.querySelectorAll(".slide");
let index = 0;

window.onload = () => {
    slides.forEach((s, i) =>{
        s.style.opacity="0";
    });
    slides[index].style.opacity="1";
    slides.forEach((s, i) => {
        s.style.transform = i === 0 ? "translateX(0%)" : "translateX(100%)";
    });
    startAutoSlide();
    setTimeout(()=>{
        alert("🚀 For better experience, it's prefered to make the Display Settings to 4K with 250% scale or FHD with 125% scale as the page is not 100% responsive, Thanks ❤️.");
        setTimeout(()=>{
        black.style.zIndex="999";
        blackScrIn();
        Alert.classList.add("show");
    }, 500);}, 500);
};

function hideAlert(){
    blackScrOut();
    Alert.classList.remove("show");
    black.style.zIndex="998";
}

function blackScrIn(){
    black.classList.add('active');
}

function blackScrOut(){
    black.classList.remove('active');
}

function search_focus(){
    blackScrIn();
    document.querySelector(".search").style.border="3px solid rgb(207, 159, 0)";
}

function search_blur(){
    blackScrOut();
    document.querySelector(".search").style.border="3px solid transparent";
}

function Show_user(){
    show_user.style.display="flex";
}
function Hide_user(){
    show_user.style.display="none";
}

show_cond_user.addEventListener("mouseover",() =>{
    Show_user();
    blackScrIn();
});
show_cond_user.addEventListener("mouseout",() =>{
    Hide_user();
    blackScrOut();
});

let show_lang = document.querySelector(".show-lang");
let show_cond_lang = document.querySelector(".show-cond-lang");

function Show_lang(){
    show_lang.style.display="flex";
}
function Hide_lang(){
    show_lang.style.display="none";
}

show_cond_lang.addEventListener("mouseover",() =>{
    Show_lang();
    blackScrIn();
});

show_cond_lang.addEventListener("mouseout",() =>{
    Hide_lang();
    blackScrOut();
});

let show_lang2 = document.querySelector(".show-lang2");
let show_cond_lang2 = document.querySelector(".show-cond-lang2");

function Show_lang2(){
    show_lang2.style.display="flex";
}
function Hide_lang2(){
    show_lang2.style.display="none";
}

show_cond_lang2.addEventListener("mouseover",() =>{
    Show_lang2();
});

show_cond_lang2.addEventListener("mouseout",() =>{
    Hide_lang2();
});



let isAnimating = false;

function showSlide(newIndex, dir){
    const current = slides[index];
    const next = slides[newIndex];

    if(isAnimating || newIndex === index) return;
    isAnimating = true;


    next.style.transition="none";
    next.style.transform=`translateX(${100 * dir}%)`;
    next.style.zIndex = 2;
    current.style.zIndex = 1;

    requestAnimationFrame(()=>{
        next.style.transition = "transform 0.4s ease";
        current.style.transition = "transform 0.4s ease";
        // Animating both slides
        next.style.opacity = "1";
        next.style.transform = "translateX(0%)";
        current.style.transform = `translateX(${-100 * dir}%)`;
    });
    
    //reset after animation ends
    setTimeout(()=>{
        current.style.opacity = "0";
        current.style.transition = "none";
        current.style.transform = `translateX(${100 * dir}%)`;
        current.style.zIndex="";
        next.style.zIndex="";
        index = newIndex;
        isAnimating = false;
    },400);


}

function nextSlide(){
    let newIndex = (index + 1) % slides.length;
    showSlide(newIndex, 1);
}

function prevSlide(){
    let newIndex = ((index - 1) + slides.length) % slides.length;
    showSlide(newIndex, -1);
}

// --- Auto Slide ---
let autoSlide;

function startAutoSlide() {
    autoSlide = setInterval(() => {
        let newIndex = (index + 1) % slides.length;
        showSlide(newIndex, "1"); // use your same function
    }, 3000); // change 3000 to your preferred interval (in ms)
}

function stopAutoSlide() {
    clearInterval(autoSlide);
}


let header = document.querySelector(".top");
let lastScroll = window.scrollY;

window.addEventListener("scroll", ()=>{
    let currentScroll = window.scrollY;
    if(lastScroll - currentScroll > 10){
        header.style.margin="0";
        header.classList.add("scroll");
    }
    else if(currentScroll - lastScroll > 10){
        
        header.style.margin="-100px 0 0";
        header.classList.remove("scroll");
    }
    lastScroll = currentScroll;
});


