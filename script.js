const shops = {
bakery:[
{
name:"Mr. Brown Bakery",
rating:"4.7 ⭐",
location:"Hazratganj, Lucknow",
phone:"+91 98765 43210",
time:"9:00 AM - 10:00 PM"
},
{
name:"The Cherry Tree Bakery",
rating:"4.6 ⭐",
location:"Gomti Nagar, Lucknow",
phone:"+91 91234 56789",
time:"10:00 AM - 9:00 PM"
},
{
name:"Classic Bakery",
rating:"4.5 ⭐",
location:"Aliganj, Lucknow",
phone:"+91 99887 76655",
time:"8:30 AM - 9:30 PM"
}
],

cafe:[
{
name:"Roastery Coffee House",
rating:"4.8 ⭐",
location:"Gomti Nagar",
phone:"+91 90000 11111",
time:"9:00 AM - 11:00 PM"
},
{
name:"Cafe Repertwahr",
rating:"4.6 ⭐",
location:"Hazratganj",
phone:"+91 90000 22222",
time:"10:00 AM - 10:00 PM"
},
{
name:"The Hazelnut Factory",
rating:"4.7 ⭐",
location:"Ashiyana",
phone:"+91 90000 33333",
time:"9:00 AM - 10:00 PM"
}
]
};

const params=new URLSearchParams(window.location.search);
const category=params.get("category");

const shopList=document.getElementById("shopList");
const title=document.getElementById("categoryTitle");

if(category && shops[category]){

title.innerHTML=category.toUpperCase()+" SHOPS";

shops[category].forEach(shop=>{

shopList.innerHTML += 

<div class="shop-card">

<img src="https://via.placeholder.com/350x200" alt="${shop.name}">

<h2>${shop.name}</h2>

<p><strong>⭐ Rating:</strong> ${shop.rating}</p>

<p><strong>📍 Location:</strong> ${shop.location}</p>

<p><strong>📞 Contact:</strong> ${shop.phone}</p>

<p><strong>🕒 Timing:</strong> ${shop.time}</p>

<div class="buttons">
<button>📞 Call</button>
<button>📍 Location</button>
</div>

</div>

;