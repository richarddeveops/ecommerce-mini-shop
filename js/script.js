// Common Goods: product catalogue, quantity-aware cart, and simulated checkout.
const result=document.getElementById("result");
const products=[{id:1,name:"Canvas carry tote",price:18,category:"Carry"},{id:2,name:"Ceramic desk cup",price:14,category:"Home"},{id:3,name:"Brass reading lamp",price:42,category:"Home"},{id:4,name:"Everyday notebook",price:9,category:"Paper"}];
let cart=JSON.parse(localStorage.getItem("common-goods-cart")||"[]");
// saveCart: handles one focused part of the application.
const saveCart=()=>{localStorage.setItem("common-goods-cart",JSON.stringify(cart));};
// showProducts: handles one focused part of the application.
const showProducts=()=>{let output="";for(let i=0;i<products.length;i++){output+='<button onclick="addProduct('+products[i].id+')"><strong>'+products[i].name+'</strong><br>$'+products[i].price+' · '+products[i].category+'</button>';}document.getElementById("controls").innerHTML=output;showCart();};
// addProduct: handles one focused part of the application.
const addProduct=(id)=>{let found=false;for(let i=0;i<cart.length;i++){if(cart[i].id===id){cart[i].quantity++;found=true;}}if(!found){for(let i=0;i<products.length;i++){if(products[i].id===id){cart.push({id:id,name:products[i].name,price:products[i].price,quantity:1});}}}saveCart();showCart();};
// removeProduct: handles one focused part of the application.
const removeProduct=(id)=>{for(let i=0;i<cart.length;i++){if(cart[i].id===id){cart.splice(i,1);break;}}saveCart();showCart();};
// showCart: handles one focused part of the application.
const showCart=()=>{if(cart.length===0){result.innerHTML="Your basket is empty. Choose a product above.";return;}let total=0;let output="<strong>Your basket</strong>";for(let i=0;i<cart.length;i++){const line=cart[i].price*cart[i].quantity;total+=line;output+='<p>'+cart[i].name+' · '+cart[i].quantity+' × $'+cart[i].price+' = $'+line+' <button onclick="removeProduct('+cart[i].id+')">Remove</button></p>';}output+="<h3>Total: $"+total+"</h3><button onclick=\"checkout()\">Place demo order</button>";result.innerHTML=output;};
// checkout: handles one focused part of the application.
const checkout=()=>{if(cart.length===0){result.innerHTML="Add a product before checkout.";return;}let total=0;for(let i=0;i<cart.length;i++){total+=cart[i].price*cart[i].quantity;}localStorage.setItem("common-goods-last-order",JSON.stringify({items:cart,total:total,date:new Date().toISOString()}));cart=[];saveCart();result.innerHTML="Demo order recorded. Total: $"+total+". No payment was collected.";};
showProducts();