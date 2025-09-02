
//!  app variable
let allProducts =
  localStorage.getItem("allProducts") != null
    ? JSON.parse(localStorage.getItem("allProducts"))
    : [];
diaplayAllProduct();

// ! function
// add product
function addNewProduct() {
  // * check if user upload img or not

  if (validationName() == true &&validationPrice() ==true) {
    let product = {
      name: productNameInput.value,
      price: Number(productPriceInput.value),
      category: productCategoryInput.value,
      description: productDescriptionInput.value,
    };

    allProducts.push(product);
    localStorage.setItem("allProducts", JSON.stringify(allProducts));
    diaplayAllProduct();
    clearInput();
  }
}
// clear input
function clearInput() {
  (productNameInput.value = null),
    (productPriceInput.value = null),
    (productImageInput.value = null),
    (productDescriptionInput.value = null),
    (productCategoryInput.value = null);
}
// display product
function diaplayAllProduct() {
  let htmlContainer = "";
  for (let i = 0; i < allProducts.length; i++) {
    htmlContainer += `
     <tr>
            <td>${i}</td>
            <td>${allProducts[i].name}</td>
            <td>${allProducts[i].price}</td>
            <td>${allProducts[i].category}</td>
            <td>${allProducts[i].description}</td>
         
            <td>
              <button class="update btn btn-outline-danger" id="update">
                update
              </button>
            </td>
            <td>
              <button onclick="deleteProduct(${i})" class="delete btn btn-outline-warning" id="delete">
                delete
              </button>
            </td>
          </tr>
    
    
    `;
  }
  document.getElementById("table-body").innerHTML = htmlContainer;
}

// delete product
function deleteProduct(index) {
  // splice from array
  allProducts.splice(index, 1);
  localStorage.setItem("allProducts", JSON.stringify(allProducts));
  diaplayAllProduct();
}

// search element
function searchElement() {
  let trem = searchInput.value;
  let htmlContainer = "";
  for (let i = 0; i < allProducts.length; i++) {
    if (allProducts[i].name.toLowerCase().includes(trem.toLowerCase())) {
      htmlContainer += `
      <tr>
             <td>${i}</td>
             <td>${allProducts[i].name}</td>
             <td>${allProducts[i].price}</td>
             <td>${allProducts[i].category}</td>
 
             <td>${allProducts[i].description}</td>
             
             <td>
               <button class="update btn btn-outline-danger" id="update">
                 update
               </button>
             </td>
             <td>
               <button onclick="deleteProduct(${i})" class="delete btn btn-outline-warning" id="delete">
                 delete
               </button>
             </td>
           </tr>
     
     
     `;
    }
    document.getElementById("table-body").innerHTML = htmlContainer;
  }
}

// !events
addProductBtn.addEventListener("click", () => {
  addNewProduct();
});

