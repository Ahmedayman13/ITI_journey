const showProducts = document.querySelector(".show-products-btn")
const dropList = document.querySelector("#products-list")
const info = document.querySelector(".info")
const loadInfo = document.querySelector(".load-info")
const productName = document.querySelector(".product-name")
const img = document.querySelector("img")
const productPrice = document.querySelector(".product-price")
const productCategory = document.querySelector(".product-category")
const productRating = document.querySelector(".product-rating")
showProducts.addEventListener("click",function(){
fetch("https://fakestoreapi.com/products")
    .then(function(response){
        // console.log(response)
        return response.json()
    })
    .then(function(data){
        console.log(data)
        for (let item of data){
            const option = document.createElement("option")
            option.textContent = item["title"]
            dropList.append(option)
        }
        showProducts.toggleAttribute("disabled")
    })
        
    
})

loadInfo.addEventListener("click",function(){
    fetch("https://fakestoreapi.com/products")
    .then(response=>response.json())
    .then(result=>{
        for (let product of result)
            if(product["title"]===dropList.value){
               productName.textContent=product["title"] 
               img.src=product["image"]
               productPrice.textContent=product["price"]
               productCategory.textContent=product["category"]
              const {rate,count} = product["rating"]
              productRating.textContent=`Rating: ${rate} Votes: ${count}`
               
            }
    })
})