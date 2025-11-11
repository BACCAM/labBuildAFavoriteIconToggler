function handlerFavIcon(btn) {
    let isFilled = btn.classList.toggle("filled");
    if(isFilled){
      btn.innerHTML = "&#10084;";
    }else {
      btn.innerHTML = "&#9825;";
    }
  }
  
  const favIcons = document.querySelectorAll(".favorite-icon");
  favIcons.forEach(btn => btn.addEventListener("click", () => handlerFavIcon(btn)));