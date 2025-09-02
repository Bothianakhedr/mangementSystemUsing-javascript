// ~ html element
const productNameInput = document.querySelector("#productName");
const productPriceInput = document.querySelector("#productPrice");
const productCategoryInput = document.querySelector("#productCategory");
const productImageInput = document.querySelector("#productImage");
const productDescriptionInput = document.querySelector("#productDescription");
const addProductBtn = document.querySelector(".add-btn");
const updateProductBtn = document.querySelector(".update-btn");
const searchInput = document.querySelector("#search");
const htmlContainer = document.querySelector("#table-body");
const deleteBtn = document.querySelectorAll(".delete");

// ? app variable
let productList = JSON.parse(localStorage.getItem("products")) || [];
let index = 0;

// ~ function
// * clear input
const clearInput = () => {
  productNameInput.value = null;
  productPriceInput.value = null;
  productCategoryInput.value = null;
  productDescriptionInput.value = null;
  productImageInput.value = "";

  productNameInput.classList.remove("is-valid");
  productPriceInput.classList.remove("is-valid");
  productCategoryInput.classList.remove("is-valid");
  productImageInput.classList.remove("is-valid");
  productDescriptionInput.classList.remove("is-valid");
};
// * add product
const addProduct = () => {
  if (
    validationInput(productNameInput, "#msgName") &&
    validationInput(productPriceInput, "#msgPrice") &&
    validationInput(productCategoryInput, "#msgCategory") &&
    validationInput(productDescriptionInput, "#msgDescription") &&
    validationInput(productImageInput, "#msgImage")
  ) {
    let product = {
      name: productNameInput.value,
      price: productPriceInput.value,
      category: productCategoryInput.value,
      description: productDescriptionInput.value,
      image: `image/${productImageInput.files[0]?.name}`,
    };
    productList.push(product);
    localStorage.setItem("products", JSON.stringify(productList));
    displayData();
    clearInput();
  }
};

// * delete product
const deleteProduct = (index) => {
  productList.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(productList));
  displayData();
};
// *search & display product
const displayData = () => {
  let term = searchInput.value;
  let htmlTableContainer = "";
  productList.forEach((product, index) => {
    if (product.name.toLowerCase().includes(term.toLowerCase())) {
      htmlTableContainer += `
      <tr>
              <td>${index}</td>
              <td>${product.name}</td>
              <td>${product.price}</td>
              <td>${product.category}</td>
              <td><img class=" rounded-1" src="${product.image}"/></td>
              <td>${product.description}</td>
              <td>
  <div class="d-flex gap-2 justify-content-center">
    <button data-index="${index}" class="update btn btn-sm btn-success">Update</button>
    <button data-index="${index}" class="delete btn btn-sm btn-danger">Delete</button>
  </div>
</td>

            </tr>
      `;
    }
  });
  htmlContainer.innerHTML = htmlTableContainer;
};
// *  setUpdateForm
const setUpdateForm = (indexElement) => {
  productNameInput.value = productList[indexElement].name;
  productPriceInput.value = productList[indexElement].price;
  productCategoryInput.value = productList[indexElement].category;
  productDescriptionInput.value = productList[indexElement].description;

  addProductBtn.classList.add("d-none");
  updateProductBtn.classList.remove("d-none");

  index = indexElement;
};
const updateProduct = () => {
  let product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    description: productDescriptionInput.value,
    // image:productPriceInput.value,
  };
  productList.splice(index, 1, product);
  localStorage.setItem("products", JSON.stringify(productList));
  displayData();
  clearInput();
};
// ~ validation input
const validationInput = (element, msgId) => {
  const msg = document.querySelector(msgId);

  let text = element.value;
  let regex = {
    productName: /^[A-Z][a-z]{3,8}$/,
    productPrice: /^\d+(\.\d{1,2})?$/,
    productCategory: /^(tv|mobiles|electronic|laptop)$/i,
    productDescription: /^.{3,}$/m,
    productImage: /^.{1,}\.(svg|jpg|jpeg|png)$/i,
  };
  if (regex[element.id].test(text)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    msg.classList.add("d-none");
    return true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    msg.classList.remove("d-none");
    return false;
  }
};

// ^ event
addProductBtn.addEventListener("click", addProduct);
updateProductBtn.addEventListener("click", updateProduct);

htmlContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    const index = +e.target.dataset.index;
    deleteProduct(index);
  }
  if (e.target.classList.contains("update")) {
    let index = +e.target.dataset.index;
    setUpdateForm(index);
  }
});

searchInput.addEventListener("input", displayData);
displayData();
//? validation event
const inputs = [
  { element: productNameInput, msg: "#msgName", event: "input" },
  { element: productPriceInput, msg: "#msgPrice", event: "input" },
  { element: productCategoryInput, msg: "#msgCategory", event: "input" },
  { element: productDescriptionInput, msg: "#msgDescription", event: "input" },
  { element: productImageInput, msg: "#msgImage", event: "change" },
];

inputs.forEach(({ element, msg, event }) => {
  element.addEventListener(event, (e) => {
    validationInput(e.target, msg);
  });
});
