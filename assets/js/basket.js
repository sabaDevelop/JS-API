    axios.get("https://restaurant.stepprojects.ge/api/Baskets/GetAll").then(function(response){
        const data = response.data

        data.forEach(function(item, index){
            const tr = document.createElement('tr')

            const td1 = document.createElement('td')
            td1.className = "td1"

            const td2 = document.createElement('td')
            td2.className = "td2"

            const td3 = document.createElement('td')
            td3.className = "td3"

        

            const td5 = document.createElement('td')
            td5.className = "td5"

            td1.textContent = index + 1

            const img = document.createElement('img')
            img.src = item.product.image
            img.setAttribute("width", "50px")
            img.setAttribute("height", "50px")

            const title = document.createElement('p')
            title.textContent = item.product.name

            let currentQty = item.quantity;
            let unitPrice = item.price;
            td3.textContent = (unitPrice * currentQty) + "$";

            const minusBtn = document.createElement('button');
            minusBtn.textContent = "-";
            minusBtn.style.padding = "2px 8px";
            minusBtn.style.marginRight = "10px";
            minusBtn.style.cursor = "pointer";
            minusBtn.className = "minusBtn"

            const plusBtn = document.createElement('button');
            plusBtn.textContent = "+";
            plusBtn.style.padding = "2px 8px";
            plusBtn.style.marginLeft = "10px";
            plusBtn.style.cursor = "pointer";
            plusBtn.className = "plusBtn"

            const qtySpan = document.createElement('span');
            qtySpan.textContent = currentQty;

            plusBtn.onclick = function() {
                plusBtn.disabled = true; 
                let newQty = currentQty + 1;

                axios.put("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
                    quantity: newQty,
                    price: unitPrice,
                    productId: item.product.id
                }).then(function(resp) {
                    currentQty = newQty;
                    qtySpan.textContent = currentQty;
                    td3.textContent = (unitPrice * currentQty) + "$";
                    plusBtn.disabled = false; 
                }).catch(function(error) {
                    console.log(error);
                    plusBtn.disabled = false;
                });
            };

            minusBtn.onclick = function() {
                if (currentQty > 1) { 
                    minusBtn.disabled = true;
                    let newQty = currentQty - 1;

                    axios.put("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
                        quantity: newQty,
                        price: unitPrice,
                        productId: item.product.id
                    }).then(function(resp) {
                        currentQty = newQty;
                        qtySpan.textContent = currentQty;
                        td3.textContent = (unitPrice * currentQty) + "$";
                        minusBtn.disabled = false;
                    }).catch(function(error) {
                        console.log(error);
                        minusBtn.disabled = false;
                    });
                }
            };

            
            const foodNm = document.createElement('div')
            foodNm.className = 'foodNm'

            const deleteBtn = document.createElement("button")
            deleteBtn.className = "dlt"
            deleteBtn.textContent = "Delete"

            const actionBtn = document.createElement('div')
            actionBtn.className = 'actBtn'

            const mount = document.createElement('div')
            mount.className = 'mount'

            deleteBtn.onclick = function(){
                axios.delete("https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/" + item.product.id).then(function(respnose){
                    window.location.reload()
                }).catch(function(error){
                    console.log(error)
                })
            }



            foodNm.appendChild(img)
            foodNm.appendChild(title)
            td2.appendChild(foodNm)

            
            mount.appendChild(minusBtn)
            mount.appendChild(qtySpan)
            mount.appendChild(plusBtn)
            actionBtn.appendChild(mount)
            actionBtn.appendChild(deleteBtn)

            td5.appendChild(actionBtn)

            tr.appendChild(td1)
            tr.appendChild(td2)
            tr.appendChild(td3)
            tr.appendChild(td5)
            document.getElementById("item").appendChild(tr)
        })
    }).catch(function(error){
        console.log(error)
    })