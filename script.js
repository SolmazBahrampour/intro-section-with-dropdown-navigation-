const dropDown1 = document.querySelector('.js-features');
const dropDown2 = document.querySelector('.js-company');

const list1 = document.querySelector('.menu-list1');
const list2 = document.querySelector('.menu-list2');


let displayOpen = false;

dropDown1.addEventListener("click" , () => {
  toggleDropDown1();
});

function toggleDropDown1() {
  if(displayOpen) {
    list1.style.display = "none";
    displayOpen = false;
  }
  else  {
    list1.style.display = "block";
    displayOpen= true;
  }
}


let displayOpen2 = false;

dropDown2.addEventListener("click", () => {
  toggleDropDown2();
});

function toggleDropDown2() {
  if(displayOpen2) {
    list2.style.display = "none";
    displayOpen2 = false;
  }
  else {
    list2.style.display = "block";
    displayOpen2 = true;
  }
}

const menuOpen = document.querySelector('.menu-open');
const menuClose = document.querySelector('.menu-close');
const menu = document.querySelector('.js-list');

menuOpen.addEventListener("click" , () => {
  menu.style.display = "block";
});

menuClose.addEventListener("click" , () => {
  menu.style.display = "none";
});


document.addEventListener("click" , (e) => {
  let target = e.target;

  if(!dropDown1.contains(target) && !dropDown2.contains(target) && !list1.contains(target) && !list2.contains(target)) {
    list1.style.display = "none";
    list2.style.display = "none";

    displayOpen = false;
    displayOpen2 = false;
  }
})


