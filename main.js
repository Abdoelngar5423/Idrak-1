
function selectedItem(value) {
  let navButton = document.querySelectorAll(".nav-link");
  navButton.forEach((navBtn) => {
    if (value.toUpperCase() === navBtn.innerHTML.toUpperCase()) {
      navBtn.classList.add("nav-active");
    } else {
      navBtn.classList.remove("nav-active");
    }
  })
  
}
window.onload = function () {
  selectedItem('الرئيسية')
}

let redHeart = document.querySelector(".fa-heart");

redHeart.addEventListener('click', function () {
  this.classList.toggle("red-active")
})
