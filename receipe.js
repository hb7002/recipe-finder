let ipt=document.querySelector("#input");
let fimage=document.querySelector(".pic");
let explain=document.querySelector(".explain");
let name=document.querySelector(".head");
let searchbut=document.querySelector("#fbutton");
let end=document.querySelector(".end");
let error=document.querySelector(".error");
let popup=document.querySelector(".popup");
let list=document.querySelector(".list");
let firsth=document.querySelector(".first");
let instruction=document.querySelector(".instruction");
let youtube=document.querySelector(".youtube");
let itemlist=document.querySelector(".itemlist");
let ingredient=document.querySelector(".ingredient");
let close=document.querySelector(".close");
let ull=document.querySelector(".ull");
const url="https://themealdb.com/api/json/v1/1/search.php?s="

let dishes = document.querySelectorAll(".one");

dishes.forEach(dish=>{
    dish.addEventListener("click",()=>{

        let name = dish.querySelector("h5").textContent;

        ipt.value = name;
        changebox(name);

    });
});

async function changebox(order){
    error.style.display="none";
    end.innerHTML="";
    let response = await fetch(url + order);
    let data = await response.json();
    console.log(data);
    if (data.meals!=null){
        data.meals.forEach(items => {
            let b=document.createElement('div');
            b.classList.add('box');

            b.innerHTML=`
            <img class="pic" src="${items.strMealThumb}">
            <div class="head">${items.strMeal}</div>
            <div class="explain">${items.strCategory}</div>
            <div class="popup">
            <button class="i">click me</button>
            </div>
            `;
            let ib=b.querySelector(".i");
            ib.addEventListener("click",()=>{
                ingredient.style.display="flex";
                close.addEventListener("click",()=>{
                    ingredient.style.display="none";
                })
                firsth.innerHTML=`${items.strMeal}`;
                youtube.innerHTML=`<a href="${items.strYoutube}">video link</a>`;
                instruction.innerHTML=`${items.strInstructions}`;
                ull.innerHTML = "";   // clear previous ingredients
                for(let i = 1; i <= 20; i++){

                    let str = items["strIngredient" + i];
                    let measure = items["strMeasure" + i];

                    if(str && str.trim() !== ""){

                        let litem = document.createElement("li");
                        litem.textContent = `${str} - ${measure}`;

                        ull.appendChild(litem);
                    }
                }



            })
            end.appendChild(b);
            
        });
    }
    else{
        error.style.display="block";
    }
}
searchbut.addEventListener("click",()=>{
    changebox(ipt.value)
    
})
ipt.addEventListener("keydown",(e)=>{
   if(e.key==="Enter" && ipt.value.trim()!==""){
      changebox(ipt.value);
   }
});
list.addEventListener("click",()=>{
    ingredient.style.display="flex";
})
ingredient.addEventListener("click",()=>{
    ingredient.style.display="none";
})
