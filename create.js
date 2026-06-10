const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/list"

const thumbnailInput = document.getElementById("thumbnail")
const brandInput = document.getElementById("brand")
const nameInput = document.getElementById("name")
const subcategoryInput = document.getElementById("subcategory")
const discountInput = document.getElementById("discount")
const priceInput = document.getElementById("price")
const btnCreate = document.getElementById("btnCreate")

async function createProducts() {
    const newData = {
      thumbnail:thumbnailInput.value,
      brand:brandInput.value,
      name:nameInput.value,
      subcategory:subcategoryInput.value,
      discount:discountInput.value,
      price:priceInput.value
    }

    try {
        const res = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newData)
        })
        brandInput.value = ""
        priceInput. value = ""
        thumbnailInput.value = ""
        nameInput.value = ""
        subcategoryInput.value = "" 
        discountInput.value = ""
    } catch (error) {
    }
}
btnCreate.onclick = createProducts