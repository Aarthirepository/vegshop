const API_URL = "https://crudcrud.com/api/d1bc2fd85e5c4709a68a20c42f7a0f70/vegshop";

window.addEventListener("DOMContentLoaded", () => {
  axios.get(API_URL)
    .then((res) => {
        totalveg = res.data.length
        document.getElementById('total').textContent = totalveg
      res.data.forEach(displayVegInfo);
    })
    .catch((err) => console.log(err));
});

const addToShop = document.getElementById('add')
let totalveg = 0
addToShop.addEventListener('click', ()=>{
    const name = document.getElementById('name').value 
    const price = document.getElementById('price').value
    const quantity = document.getElementById('quantity').value


    const vegDetails = {
        name :name,
        price:price,
        quantity:quantity
    }

 
    axios.post(API_URL, vegDetails)
    .then((res)=>{
        const vegInfo =res.data
        totalveg++
        const total = document.getElementById('total')
        total.textContent =totalveg
        displayVegInfo(vegInfo)
        document.getElementById("name").value = '';
        document.getElementById("price").value = '';
        document.getElementById("quantity").value = '';

    })
    .catch(err=>console.log(err))
})

 function displayVegInfo(veglist) {
     const li = document.createElement('li')
     li.classList = 'veg-list'
     li.appendChild(
         document.createTextNode(
             `${veglist.name} RS: ${veglist.price}  ${veglist.quantity}KG`
            )
        )
        
        const inputElement = document.createElement('input')
        inputElement.id ='order'
        li.appendChild(inputElement)
        
        const buyBtn = document.createElement('button')
        buyBtn.textContent = 'Buy'
        li.appendChild(buyBtn)
        

        buyBtn.addEventListener('click', ()=>{
         const orderQty = parseInt(inputElement.value, 10)
         const currentQty = parseInt(veglist.quantity,10)

          if(parseInt(currentQty,10) ===0){
            axios.delete(`${API_URL}/${veglist._id}`)
               .then(() => {
                 totalveg--;
                 document.getElementById("total").textContent = totalveg;
                 li.remove();
               })
               .catch((err) => console.log(err));
          }

          if(isNaN(orderQty) || orderQty <=0 ){
            alert('Please enter a valid quantity to buy')
            return
          }
          if(orderQty > currentQty ){
            alert( `Only ${currentQty} is avaialble please enter a lower quantity`)
            return
          }
        
            const updatedQty= currentQty - orderQty
            const updatedveg ={
                name: veglist.name,
                price:veglist.price,
                quantity:updatedQty
        }
           axios
             .put(`${API_URL}/${veglist._id}`, updatedveg)
             .then(() => {
               veglist.quantity = updatedQty;
               if (updatedQty === 0) {
                 // Delete item when quantity is 0
                 return axios.delete(`${API_URL}/${veglist._id}`);
               }
             })
             .then(() => {
               if (updatedQty === 0) {
                 totalveg--;
                 document.getElementById("total").textContent = totalveg;
                 li.remove();
               } else {
                 // Update UI text for remaining quantity
                 li.firstChild.textContent = `${veglist.name} RS: ${veglist.price} ${updatedQty}KG`;
               }
             })
             .catch((err) => console.log(err));
    
       })

     const deleteBtn = document.createElement('button')
     deleteBtn.textContent = "Delete"
     li.appendChild(deleteBtn)

     deleteBtn.addEventListener('click', ()=>{
        axios.delete(`${API_URL}/${veglist._id}`)
        .then(()=>{
            totalveg--
            document.getElementById('total').textContent = totalveg
            li.remove()
        })
        .catch(err=>console.log(err))
     })

     const ul = document.getElementById('veg')
     ul.appendChild(li)

}

