function getData(){
    document.getElementById("clearBtn").disabled = true
    document.getElementById('foods').innerHTML = ""
    document.getElementById('category').value = ""
    document.getElementById('spiciness').value = ""
    document.getElementById("vegetarian").checked = false
    document.getElementById("nuts").checked = false
    axios.get("https://restaurant.stepprojects.ge/api/Products/GetAll").then(function(response){
            response.data.forEach(function(product) {

                const card = document.createElement('div')
                card.className = 'card'

                const cardBody = document.createElement('div')
                cardBody.className = 'cardBody'
                

                const img = document.createElement('img')
                img.src = product.image
                img.className = 'food-img'

                const h1 = document.createElement('h1')
                h1.textContent = product.name
                h1.className = 'title'

                const price = document.createElement('p')
                price.textContent = product.price + "$"
                price.className = 'pr'

                const spic = document.createElement('p')
                spic.textContent = "spiciness: " + product.spiciness
                spic.className = 'spiciness'

                const button = document.createElement('button')
                button.textContent = "Add To Cart"
                button.className = 'btn'

                button.addEventListener("click", function() {
                    button.disabled = true;
                    button.textContent = "Adding...";

                    axios.post("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
                        quantity: 1,
                        price: product.price,
                        productId: product.id
                    }).then(function(response) {
                        console.log(response);
                        button.textContent = "Added";
                        button.style.backgroundColor = "#16C60C";
                        button.style.cursor = "default";
                    }).catch(function(error) {
                        console.log(error);
                        button.disabled = false;
                        button.textContent = "Add To Cart";
                    });
                });
              
                const priceBtn = document.createElement('div')
                priceBtn.className = 'priceBtn'

                const nutVeg = document.createElement('div')
                nutVeg.className = 'nutVeg'

                priceBtn.appendChild(price)
                priceBtn.appendChild(button)
                cardBody.appendChild(img)
                cardBody.appendChild(h1)
                cardBody.appendChild(spic)
                cardBody.appendChild(nutVeg)

                if (product.vegeterian === true || product.vegeterian === 1) {
                    vegeterian = document.createElement('p');
                    vegeterian.textContent = "Vegeterian: 🟢";
                    nutVeg.appendChild(vegeterian);
                } else{
                    vegetarian = document.createElement('p');
                    vegetarian.textContent = "Vegetarian: 🔴";
                    nutVeg.appendChild(vegetarian);
                }

                if (product.nuts === true || product.nuts === 1) {
                    nuts = document.createElement('p');
                    nuts.textContent = "Nuts: 🟢";
                    nutVeg.appendChild(nuts);
                } else{
                    nuts = document.createElement('p');
                    nuts.textContent = "Nuts: 🔴";
                    nutVeg.appendChild(nuts);
                }
            
                cardBody.appendChild(priceBtn)

                card.appendChild(cardBody)

                document.getElementById('foods').appendChild(card)
            });
        }).catch(function(error){
            console.log(error)
        })
    }

    window.onload = function(){
        getData()
    }
axios.get("https://restaurant.stepprojects.ge/api/Categories/GetAll").then(function(response){
            response.data.forEach(function(item) {
                var option = document.createElement('option')
                option.value = item.id
                option.textContent = item.name
                
                document.getElementById('category').appendChild(option)

            });
        }).catch(function(error){
            console.log(error)
        })

function filter(option){
    document.getElementById("clearBtn").disabled = false
    document.getElementById('foods').innerHTML = ""
    axios.get("https://restaurant.stepprojects.ge/api/Products/GetFiltered?categoryId=" + option.value).then(function(response){
        response.data.forEach(function(product) {

                const card = document.createElement('div')
                card.className = 'card'

                const cardBody = document.createElement('div')
                cardBody.className = 'cardBody'
                

                const img = document.createElement('img')
                img.src = product.image
                img.className = 'food-img'

                const h1 = document.createElement('h1')
                h1.textContent = product.name
                h1.className = 'title'

                const price = document.createElement('p')
                price.textContent = product.price + "$"
                price.className = 'pr'

                const spic = document.createElement('p')
                spic.textContent = "spiciness: " + product.spiciness
                spic.className = 'spiciness'

                const button = document.createElement('button')
                button.textContent = "Add To Cart"
                button.className = 'btn'

                button.addEventListener("click", function() {
                    button.disabled = true;
                    button.textContent = "Adding...";

                    axios.post("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
                        quantity: 1,
                        price: product.price,
                        productId: product.id
                    }).then(function(response) {
                        console.log(response);
                        button.textContent = "Added";
                        button.style.backgroundColor = "#16C60C";
                        button.style.cursor = "default";
                    }).catch(function(error) {
                        console.log(error);
                        button.disabled = false;
                        button.textContent = "Add To Cart";
                    });
                });

                const priceBtn = document.createElement('div')
                priceBtn.className = 'priceBtn'

                const nutVeg = document.createElement('div')
                nutVeg.className = 'nutVeg'

                priceBtn.appendChild(price)
                priceBtn.appendChild(button)
                cardBody.appendChild(img)
                cardBody.appendChild(h1)
                cardBody.appendChild(spic)
                cardBody.appendChild(nutVeg)

                if (product.vegeterian === true || product.vegeterian === 1) {
                    vegeterian = document.createElement('p');
                    vegeterian.textContent = "Vegeterian: 🟢";
                    nutVeg.appendChild(vegeterian);
                } else{
                    vegetarian = document.createElement('p');
                    vegetarian.textContent = "Vegetarian: 🔴";
                    nutVeg.appendChild(vegetarian);
                }

                if (product.nuts === true || product.nuts === 1) {
                    nuts = document.createElement('p');
                    nuts.textContent = "Nuts: 🟢";
                    nutVeg.appendChild(nuts);
                } else{
                    nuts = document.createElement('p');
                    nuts.textContent = "Nuts: 🔴";
                    nutVeg.appendChild(nuts);
                }
            
                cardBody.appendChild(priceBtn)

                card.appendChild(cardBody)

                document.getElementById('foods').appendChild(card)
            });
    }).catch(function(error){
        console.log(error)
    })
}

function applyFilters(){

    const categoryId = document.getElementById("category").value
    const spiciness = document.getElementById("spiciness").value
    const vegetarian = document.getElementById("vegetarian").checked
    const nuts = document.getElementById("nuts").checked

    document.getElementById("foods").innerHTML = ""

    axios.get("https://restaurant.stepprojects.ge/api/Products/GetAll")
    .then(function(response){

        let products = response.data

        if(categoryId){
            products = products.filter(p => p.categoryId == categoryId)
        }

        if(spiciness){
            products = products.filter(p => p.spiciness == spiciness)
        }

        if(vegetarian){
            products = products.filter(p => p.vegeterian == true || p.vegeterian == 1)
        }

        if(nuts){
            products = products.filter(p => p.nuts == true || p.nuts == 1)
        }

        renderProducts(products)

        document.getElementById("clearBtn").disabled = false

    }).catch(function(error){
        console.log(error)
    })
}

function renderProducts(products){
    const container = document.getElementById('foods');
    container.innerHTML = "";

    products.forEach(function(product){
        const card = document.createElement('div');
        card.className = 'card';
        const cardBody = document.createElement('div');
        cardBody.className = 'cardBody';

        const img = document.createElement('img');
        img.src = product.image;
        img.className = 'food-img';

        const h1 = document.createElement('h1');
        h1.textContent = product.name;
        h1.className = 'title';

        const price = document.createElement('p');
        price.textContent = product.price + "$";
        price.className = 'pr';

        const spic = document.createElement('p');
        spic.textContent = "spiciness: " + product.spiciness;
        spic.className = 'spiciness';

        const button = document.createElement('button');
        button.textContent = "Add To Cart";
        button.className = 'btn';

        button.addEventListener("click", function() {
            button.disabled = true;
            button.textContent = "Adding...";
            axios.post("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
                quantity: 1,
                price: product.price,
                productId: product.id
            }).then(function(response) {
                button.textContent = "Added";
                button.style.backgroundColor = "#16C60C";
                button.style.cursor = "default";
            }).catch(function(error) {
                console.log(error);
                button.disabled = false;
                button.textContent = "Add To Cart";
            });
        });

        const priceBtn = document.createElement('div');
        priceBtn.className = 'priceBtn';
        const nutVeg = document.createElement('div');
        nutVeg.className = 'nutVeg';

        priceBtn.appendChild(price);
        priceBtn.appendChild(button);

        cardBody.appendChild(img);
        cardBody.appendChild(h1);
        cardBody.appendChild(spic);
        cardBody.appendChild(nutVeg);
        cardBody.appendChild(priceBtn);

        if (product.vegeterian || product.vegeterian === 1) {
            const vegeterian = document.createElement('p');
            vegeterian.textContent = "Vegeterian: 🟢";
            nutVeg.appendChild(vegeterian);
        } else {
            const vegeterian = document.createElement('p');
            vegeterian.textContent = "Vegeterian: 🔴";
            nutVeg.appendChild(vegeterian);
        }

        if (product.nuts || product.nuts === 1) {
            const nuts = document.createElement('p');
            nuts.textContent = "Nuts: 🟢";
            nutVeg.appendChild(nuts);
        } else {
            const nuts = document.createElement('p');
            nuts.textContent = "Nuts: 🔴";
            nutVeg.appendChild(nuts);
        }

        card.appendChild(cardBody);
        container.appendChild(card);
    });
}

function clearFilters(){
    document.getElementById("category").value = "";
    document.getElementById("spiciness").value = "";

    document.getElementById("vegetarian").checked = false
    document.getElementById("nuts").checked = false

    document.getElementById("clearBtn").disabled = true;
    getData();
}