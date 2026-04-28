let products = [
 {id:1,name:"Casio G-Shock",price:5000,img:"https://images.unsplash.com/photo-1518546305927-5a555bb7020d"},
 {id:2,name:"Apple Watch",price:30000,img:"https://images.unsplash.com/photo-1518441902113-cf3e4a7ecf7c"},
 {id:3,name:"Citizen Eco Drive",price:12000,img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"},
 {id:4,name:"Rolex",price:800000,img:"https://images.unsplash.com/photo-1508057198894-247b23fe5ade"},
 {id:5,name:"Fossil Gen 5",price:15000,img:"https://images.unsplash.com/photo-1516822003754-cca485356ecb"},
 {id:6,name:"Titan",price:4000,img:"https://images.unsplash.com/photo-1547996160-81dfa63595aa"},
 {id:7,name:"Seiko",price:20000,img:"https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3"},
 {id:8,name:"Omega",price:600000,img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314"},
 {id:9,name:"Tag Heuer",price:250000,img:"https://images.unsplash.com/photo-1516637090014-cb1ab78511f5"},
 {id:10,name:"Patek Philippe",price:1000000,img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function displayProducts(list){
  let container = document.getElementById("products");
  container.innerHTML="";
  list.forEach(p=>{
    container.innerHTML += `
    <div class="product">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add</button>
    </div>`;
  });
}

displayProducts(products);

// SEARCH
document.getElementById("search").addEventListener("input",(e)=>{
 let val=e.target.value.toLowerCase();
 displayProducts(products.filter(p=>p.name.toLowerCase().includes(val)));
});

// CART
function addToCart(id){
 let product=products.find(p=>p.id===id);
 cart.push(product);
 localStorage.setItem("cart",JSON.stringify(cart));
 updateCart();
}

function updateCart(){
 document.getElementById("cart-count").innerText=cart.length;
 let items=document.getElementById("cart-items");
 items.innerHTML="";
 let total=0;

 cart.forEach((item,i)=>{
   total+=item.price;
   items.innerHTML+=`<li>${item.name} ₹${item.price}
   <button onclick="removeItem(${i})">X</button></li>`;
 });

 document.getElementById("total").innerText=total;
}

function removeItem(i){
 cart.splice(i,1);
 localStorage.setItem("cart",JSON.stringify(cart));
 updateCart();
}

function openCart(){document.getElementById("cart").classList.add("active");}
function closeCart(){document.getElementById("cart").classList.remove("active");}

// AUTH
function signup(){
 let u=username.value, p=password.value;
 localStorage.setItem(u,p);
 alert("Signup success");
}

function login(){
 let u=username.value, p=password.value;
 if(localStorage.getItem(u)===p){
   localStorage.setItem("loggedIn",u);
   document.getElementById("user-info").innerText="Hello "+u;
   document.getElementById("auth").style.display="none";
 } else alert("Invalid");
}

function logout(){
 localStorage.removeItem("loggedIn");
 location.reload();
}

// ORDER TRACK
function trackOrder(){
 let id=document.getElementById("order-id").value;
 let order=orders.find(o=>o.id==id);
 document.getElementById("order-status").innerText=
   order? "Status: Delivered ✅" : "Order not found";
}

updateCart();