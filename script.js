function activateFavButton(){
  let allButtons = document.getElementsByClassName("favorite-button") ;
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


function ShowOnlySelectedSorted(){

  /* to do: readind filtering elements state */
  let maxPrice        = 400                       ;
  let filter          = false      ;
  let brandCriteria   = "Samsung"                  ;
  let sort            = true                               ;
  let sortingCriteria =  "rating" ;  /*  alpha" | "price" */
  let a2z             = true ;
  /* to do: readind filtering elements state to remove the manual values used for testing the function */

  let htmlInsertLocation = document.getElementById("productsContainer") ;

  let selected =  (filter) ? products.filter( (p) => p.brand == brandCriteria) : products ;

  selected = selected.filter((p) => p.price <= maxPrice )

  if (sort){
    switch (sortingCriteria) {
      case "alpha":
        selected.sort( (a, b) => a.name.localeCompare(b.name) )
        break;

      case "price":
        selected.sort( (a, b) => a.price - b.price  )
        break;
      
      case "rating":
        selected.sort( (a, b) => a.rating - b.rating  )
        break;
    }
  }

  selected = (a2z) ? selected : selected.reverse() ;

  while( htmlInsertLocation.firstChild )
    htmlInsertLocation.removeChild( htmlInsertLocation.firstChild );
  
  for (let p of selected) 
    htmlInsertLocation.insertAdjacentHTML("beforeend", createProductCard(p)) ;

  activateFavButton() ;
  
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

  let filterButton = document.getElementsByClassName("button-primary")[0]
  filterButton.addEventListener('click', ShowOnlySelectedSorted )

});


