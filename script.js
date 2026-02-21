let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
let total = 0;

function addToCart(item,price){
  cart.push({item,price});
  localStorage.setItem("cart",JSON.stringify(cart));
  alert("Added to Cart");
}

function loadCart(){
  let list=document.getElementById("cartItems");
  if(!list) return;
  list.innerHTML="";
  total=0;
  cart.forEach(c=>{
    let li=document.createElement("li");
    li.innerText=c.item+" - ₹"+c.price;
    list.appendChild(li);
    total+=c.price;
  });
  document.getElementById("total").innerText=total;
}

function placeOrder(){
  if(cart.length==0){ alert("Cart Empty"); return; }
  orders.push({amount:total,status:"Preparing"});
  localStorage.setItem("orders",JSON.stringify(orders));
  localStorage.removeItem("cart");
  alert("Order Placed! Delivery in 15 mins 🚚");
  window.location="admin.html";
}

function loadOrders(){
  let list=document.getElementById("orderList");
  if(!list) return;
  list.innerHTML="";
  orders.forEach((o,i)=>{
    let li=document.createElement("li");
    li.innerText="Order ₹"+o.amount+" - "+o.status;
    list.appendChild(li);
  });
}

function login(){
  let user=document.getElementById("user").value;
  let pass=document.getElementById("pass").value;
  if(user=="admin" && pass=="admin123"){
    window.location="admin.html";
  } else {
    alert("Login Successful");
    window.location="menu.html";
  }
}

function addReview(){
  let text=document.getElementById("reviewText").value;
  reviews.push(text);
  localStorage.setItem("reviews",JSON.stringify(reviews));
  loadReviews();
}

function loadReviews(){
  let list=document.getElementById("reviewList");
  if(!list) return;
  list.innerHTML="";
  reviews.forEach(r=>{
    let li=document.createElement("li");
    li.innerText=r;
    list.appendChild(li);
  });
}