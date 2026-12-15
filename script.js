function activateFavButton(){
  let allButtons = document.getElementsByClassName("favorite-button") ;
  console.log("nb = ", allButtons.length)
  console.log(allButtons)
  for (const b of allButtons) {
    b.addEventListener('click', function() { b.closest(".product-card").classList.toggle("is-favorite"); } )
  }
}

function createProductCard(phone){
 let htmlCode =  ` 
      <article class="product-card">

        <div class="product-image">
          <img src="${phone.thumbnail}" alt="miniature -- ${phone.title}">
        </div>
        <div class="product-info">
          <h4 class="product-brand" >${phone.brand}</h4>
          <h3>${phone.title}</h3>
          <p class="product-description">${phone.description}</p>
          <div class="product-info"> 
            <div class="spaced"> 
              <p class="product-rating"> ★ ${phone.rating}  </p> 
              <p> ${phone.stock} <br> en stock </p>
            </div>
            <p class="product-price"> ${phone.price} €</p></div>
        </div>   

        <div class="favorite-button-wrapper hidden">
          <button class="favorite-button" type="button" aria-label="Ajouter ${phone.title} aux favoris">
            <i class="fa-regular fa-heart" aria-hidden="true"></i>
            <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
          </button>
        </div>

      </article>
  ` ;

  return htmlCode ;
}

const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  products = data.products;
  let htmlInsertLocation = document.getElementById("productsContainer") ;
  for (let p of products) {
    htmlInsertLocation.insertAdjacentHTML("beforeend", createProductCard(p)) ;
  }
  activateFavButton() ;
});
