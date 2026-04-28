function payNow(){

 if(cart.length===0){
   alert("Cart empty");
   return;
 }

 let total = cart.reduce((sum,i)=>sum+i.price,0);

 var options = {
   "key": "YOUR_RAZORPAY_KEY_ID", // replace this
   "amount": total * 100,
   "currency": "INR",
   "name": "Watch Store",
   "description": "Purchase",
   "handler": function (response){

     let orderId = "ORD" + Math.floor(Math.random()*100000);

     let orders = JSON.parse(localStorage.getItem("orders")) || [];
     orders.push({id:orderId});
     localStorage.setItem("orders",JSON.stringify(orders));

     alert("Payment Success! Order ID: " + orderId);

     localStorage.removeItem("cart");
     location.reload();
   }
 };

 var rzp = new Razorpay(options);
 rzp.open();
}