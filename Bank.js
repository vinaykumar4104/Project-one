// const slider=document.getElementById("card-slider");
// const goLeft=document.getElementById("left")
// const goRight=document.getElementById("right")


// goLeft.addEventListener("click",()=>{
//     slider.scrollLeft -=350;
// });

// goRight.addEventListener("click",()=>{
//     slider.scrollLeft +=350;
// });


const slider = document.getElementById("card-slider");
const goLeft = document.getElementById("left");
const goRight = document.getElementById("right");

// update button states
function buttonupdate() {
    goLeft.disabled = slider.scrollLeft <= 0;
    goRight.disabled =
        slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 1;
}

// left button
goLeft.addEventListener("click", () => {
    slider.scrollLeft -= 350;
    setTimeout(buttonupdate, 300);
});

// right button
goRight.addEventListener("click", () => {
    slider.scrollLeft += 350;
    setTimeout(buttonupdate, 300);
});

// update on manual scroll
slider.addEventListener("scroll", buttonupdate);

// initial state
buttonupdate();






const personalMenu = document.getElementById("personalMenu");
const megaMenu = document.getElementById("personalMega");

let hideTimeout;

// show menu
personalMenu.addEventListener("mouseenter", () => {
    clearTimeout(hideTimeout);
    megaMenu.style.display = "flex";
});

// hide menu with delay
personalMenu.addEventListener("mouseleave", () => {
    hideTimeout = setTimeout(() => {
        megaMenu.style.display = "none";
    },200);
});





const businessmenu = document.getElementById("businessmenu");
const businessmega = document.getElementById("businessmega");

let businessTimeout;

/* SHOW */
businessmenu.addEventListener("mouseenter", () => {
  clearTimeout(businessTimeout);
  businessmega.style.display = "flex";
});

/* DELAYED HIDE when leaving menu */
businessmenu.addEventListener("mouseleave", () => {
  businessTimeout = setTimeout(() => {
    businessmega.style.display = "none";
  }, 200);
});






// FAQ Toggle
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    item.querySelector(".faq-question").addEventListener("click", () => {
        item.classList.toggle("active");
    });
});




const resourcesMenu = document.getElementById("resourcesMenu");
const resourcesDropdown = document.getElementById("resourcesDropdown");

let resourcesTimeout;

resourcesMenu.addEventListener("mouseenter", () => {
    clearTimeout(resourcesTimeout);
    resourcesDropdown.style.display = "flex";
});

resourcesMenu.addEventListener("mouseleave", () => {
    resourcesTimeout = setTimeout(() => {
        resourcesDropdown.style.display = "none";
    }, 200);
});




const aboutMenu = document.getElementById("aboutMenu");
const aboutDropdown = document.getElementById("aboutDropdown");

let aboutTimeout;

aboutMenu.addEventListener("mouseenter", () => {
    clearTimeout(aboutTimeout);
    aboutDropdown.style.display = "flex";
});

aboutMenu.addEventListener("mouseleave", () => {
    aboutTimeout = setTimeout(() => {
        aboutDropdown.style.display = "none";
    }, 200);
});





const nriMenu = document.getElementById("nriMenu");
const nriMega = document.getElementById("nriMega");

let nriTimeout;

// SHOW NRI MENU
nriMenu.addEventListener("mouseenter", () => {
    clearTimeout(nriTimeout);
    nriMega.style.display = "flex";
});


nriMenu.addEventListener("mouseleave", () => {
    nriTimeout = setTimeout(() => {
        nriMega.style.display = "none";
    }, 200);
});





const helpMenu = document.getElementById("helpMenu");
const helpDropdown = document.getElementById("helpDropdown");

let helpTimer;

/* SHOW */
helpMenu.addEventListener("mouseenter", () => {
  clearTimeout(helpTimer);
  helpDropdown.style.display = "flex";
});


/* HIDE */
helpMenu.addEventListener("mouseleave", () => {
  helpTimer = setTimeout(() => {
    helpDropdown.style.display = "none";
  }, 200);
});




const countryMenu = document.getElementById("countryMenu");
const countryDropdown = document.getElementById("countryDropdown");

let countryTimer;

/* SHOW */
countryMenu.addEventListener("mouseenter", () => {
  clearTimeout(countryTimer);
  countryDropdown.style.display = "block";
});


/* HIDE */
countryMenu.addEventListener("mouseleave", () => {
  countryTimer = setTimeout(() => {
    countryDropdown.style.display = "none";
  }, 200);
});



