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

  /* for manual testing, it is ok */
  /* for reading elements state is not ok */
  /* for manual testing, it is ok: reading filtering elements state is not ok */
  let maxPrice        = 400                       ;
  let filter          = false      ;
  let brandCriteria   = "Samsung"  //  | "Oppo" |  "Apple"  ...             
  let sort            = true                               ;
  let sortingCriteria =  "rating" ;  /*  alpha" | "price" */
  let a2z             = true ;
  /* to do: reading filtering elements state to remove the manual values used for testing the function */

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

  let html_filterButton = document.getElementsByClassName("button-primary")[0]
  html_filterButton.addEventListener('click', ShowOnlySelectedSorted )

  let html_inputMaxPrice = document.getElementById("max-price")
  let html_labelMaxPrice = document.getElementsByClassName("control-hint")[0]

  html_inputMaxPrice.addEventListener('change', 
    function () {
      html_labelMaxPrice.innerHTML = Number(((html_inputMaxPrice.value ) * 1100) / (1100)); 
    } 
  )

let html_selectBrand = document.getElementsByClassName("brand-filter")[0]
let html_inputOrderCriteria = document.getElementById("sort-products")

});


