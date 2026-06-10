// CRUD
// C = create POST
// R = Read  GET
// U = Update PUT
// D = Delete DELETE
const products = document.getElementById("products")

const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/list"
async function getProducts() {
    try{
     const res = await fetch(API)
     const data = await res.json ()
     console.log (data)
     show(data)
    }catch (error)
    {
      console.log(error)
    }
}
getProducts()
function show (data){
 products.innerHTML = data.map((item)=>{
    return `<div class= "card">
    <img src = "${item . thumbnail}"alt = ""/>
    <div class = "card-body">
    <div class = "card-category">${item.discount}</div>
    <div class = "card-title">${item.name}</div>
    <div class = "card-brand">${item.brand}</div>
    <div class = "card-subcategory">${item.subcategory}</div>
    <div class = "card-price">${item.price}</div>
     <div class = "btns">
      <button onclick  = "openModal('${item.id}')">Update</button>
      <button onclick = "deleteProduct ('${item.id}')" class = "bts1">Delete</button>
      </div>
     </div> 
    </div>`

 }).join("")
}
const model = document.querySelector(".modal")
const closeBtn = document.querySelector("#close")
const brandInput = document.getElementById("brand")
const priceInput = document.getElementById("price")
const thumbnailInput = document.getElementById("thumbnail")
const nameInput = document.getElementById("name")
const discountInput = document.getElementById("discount")
const subcategoryInput = document.getElementById("subcategory")
const submitInput = document.querySelector("#submit")
async function openModal(id) {
    model.style.display = "flex"
    try {
        const res = await fetch(`${API}/${id}`)
        const data = await res.json()

        console.log(data)

        brandInput.value = data.brand
        priceInput.value = data.price
        thumbnailInput.value = data.thumbnail
        nameInput.value = data.name
        discountInput.value = data.discount
        subcategoryInput.value = data.subcategory

        submitInput.onclick = function (){
            updateProducts(data.id)
        }

    } catch (error) {
        console.log(error)
    }
}
function closeModal() {
    model.style.display = "none"
}

closeBtn.onclick = closeModal
async function updateProducts(id) {
    const updateDate = {
        brand: brandInput.value,
        price: priceInput.value,
        thumbnail: thumbnailInput.value,
        name : nameInput.value,
        discount:discountInput.value,
        subcategory:subcategoryInput.value 
    }

    try {
        const res = await fetch(`${API}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updateDate)
        })

        if (res.status === 200) {
            getProducts()
            closeModal()
        }

        console.log(res)
    } catch (error) {
        console.log(error)
    }
}
async function deleteProduct(id) {
    try {
        const res = await fetch(`${API}/${id}`, {
            method: "DELETE"
        })

        if (res.status === 200) {
            getProducts()
        }

    } catch (error) {
        console.log(error)
    }
}