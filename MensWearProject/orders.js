import { db, auth } from "./firebase.js";

import {
  collection,
  getDocs,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const ordersList = document.getElementById("ordersList");
const search = document.getElementById("orderSearch");
const filter = document.getElementById("statusFilter");

let allOrders = [];

onAuthStateChanged(auth, (user) => {
  if (!user || user.email !== "admin@menswear.com") {
    alert("Only admin can access this page");
    window.location.href = "login.html";
    return;
  }

  loadOrders();
});

async function loadOrders() {

  allOrders = [];

  const snapshot = await getDocs(collection(db, "orders"));

  snapshot.forEach((orderDoc) => {

    allOrders.push({
      id: orderDoc.id,
      ...orderDoc.data()
    });

  });

  renderOrders(allOrders);
  updateDashboard(allOrders);

}

function renderOrders(data){

  ordersList.innerHTML="";

  if(data.length===0){

    ordersList.innerHTML=`
    <tr>
      <td colspan="8" style="text-align:center;padding:40px;">
      No Orders Found
      </td>
    </tr>
    `;
    return;
  }

  data.forEach(order=>{

    const products=(order.items||[])
      .map(item=>`${item.name} (${item.quantity||1})`)
      .join("<br>");

    ordersList.innerHTML+=`

<tr>

<td><strong>${order.customerName}</strong></td>

<td>${order.phone}</td>

<td>${products}</td>

<td>
${order.address}<br>
${order.city} - ${order.pincode}
</td>

<td><strong>₹${order.total}</strong></td>

<td>

<span class="${order.status.toLowerCase()}">

${order.status}

</span>

</td>

<td>${order.orderDate}</td>

<td>

<select onchange="changeStatus('${order.id}',this.value)">

<option ${order.status=="Pending"?"selected":""}>Pending</option>

<option ${order.status=="Accepted"?"selected":""}>Accepted</option>

<option ${order.status=="Delivered"?"selected":""}>Delivered</option>

</select>

</td>

</tr>

`;

  });

}

function updateDashboard(data){

document.getElementById("totalOrders").innerText=data.length;

document.getElementById("acceptedOrders").innerText=
data.filter(x=>x.status=="Accepted").length;

document.getElementById("deliveredOrders").innerText=
data.filter(x=>x.status=="Delivered").length;

let revenue=0;

data.forEach(x=>{

revenue+=Number(x.total);

});

document.getElementById("totalRevenue").innerText="₹"+revenue;

}

window.changeStatus=async function(id,status){

await updateDoc(doc(db,"orders",id),{

status:status

});

loadOrders();

}

search.addEventListener("keyup",()=>{

const text=search.value.toLowerCase();

const filtered=allOrders.filter(order=>{

const products=(order.items||[])
.map(x=>x.name)
.join(" ");

return(

order.customerName.toLowerCase().includes(text) ||

order.phone.includes(text) ||

products.toLowerCase().includes(text)

);

});

renderOrders(filtered);

});

filter.addEventListener("change",()=>{

if(filter.value=="all"){

renderOrders(allOrders);

return;

}

const filtered=allOrders.filter(order=>order.status==filter.value);

renderOrders(filtered);

});