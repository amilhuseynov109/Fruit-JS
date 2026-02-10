let fixdesktop = document.getElementById("fixdesktop");
window.addEventListener("scroll", function () {
  if (window.scrollY > 60) {
    fixdesktop.classList.add("desktopfix");
  } else {
    fixdesktop.classList.remove("desktopfix");
  }
});

function menuopen() {
    const menubar = document.getElementById('menubar');

    menubar.classList.toggle('-top-full');
    menubar.classList.toggle('top-0');
}

const cards = document.getElementById('cards')
cards.className = "flex flex-wrap justify-center md:flex-nowrap md:w-[1200px] md:m-auto md:gap-12 md:mt-15"; 
const icons = ['img/icon1.svg', 'img/icon2.svg', 'img/icon3.svg', 'img/icon4.svg']
const text1 = ['Free Shipping', 'Security Payment', '30 Day Return', '24/7 Support']
const text2 = ['Free on order over $300', '100% Security Payment', '30 day money guarantee', 'Support every time fast']
for (let i = 0; i < 4; i++) {
    cards.innerHTML += `
        <div class="w-[90%] mt-5 md:w-full  md:m-auto">
            <div class="bg-[#f4f6f8]  text-center py-5 rounded-xl">
                <div class="icon w-25 h-25 bg-[#ffb524] rounded-[100%] mx-auto">
                <img class="w-15 mx-auto py-4 " src="${icons[i]}"></div>
                <div>
                <h5 class="text-[#45595b] font-[600] text-[20px] pt-2">${text1[i]}</h5>
                <p class="text-[#747d88] font-[400] text-[16px] py-2">${text2[i]}</p>
                </div>

            </div>

        </div>

    `
}

let data = ['All Products', 'Vegetables', 'Fruits', 'Bread', 'Meat']
let category = document.getElementById('category')
data.forEach(item => {
    category.innerHTML += `<li><span class="w-[130px] bg-[#f4f6f8]  hover:bg-[#ffb524] duration-300 hover:text-white text-[#45595b]  p-2 rounded-xl mt-2 ">${item}</span></li>`

}
)

let title = ['Grapes', 'Grapes', 'Raspberries', 'Apricots', 'Banana', 'Oranges', 'Raspberries', 'Grapes']
let img = ['https://themewagon.github.io/fruitables/img/fruite-item-5.jpg', 'https://themewagon.github.io/fruitables/img/fruite-item-5.jpg', 'https://themewagon.github.io/fruitables/img/fruite-item-2.jpg', 'https://themewagon.github.io/fruitables/img/fruite-item-4.jpg', 'https://themewagon.github.io/fruitables/img/fruite-item-3.jpg', 'https://themewagon.github.io/fruitables/img/fruite-item-1.jpg', 'https://themewagon.github.io/fruitables/img/fruite-item-2.jpg', 'https://themewagon.github.io/fruitables/img/fruite-item-5.jpg']
let text = ['Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod te incididunt', 'Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod te incididunt', 'Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod te incididunt',
    'Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod te incididunt', 'Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod te incididunt', 'Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod te incididunt',
    'Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod te incididunt', 'Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod te incididunt']
let price = ['$4.99', '$4.99', '$2,5', '$5,4', '$1,4', '$5,7', '$10', '$4.99']
for (let i = 0; i < title.length; i++) {
    productcards.innerHTML += `
            <div class="pr-card  w-[90%] rounded-xl border border-[#ffb524] my-5 overflow-hidden mx-auto hover:shadow-2xl  shadow-black/80 transition-all ease-in-out duration-300 ">
                <div class="img-card  relative hover:scale-110 duration-300 ease-in-out overflow-hidden">
                    <img src="${img[i]}" class="object-cover w-full ">
                    <span class="bg-[#ffb524] text-white p-2 rounded-2xl absolute  top-2 left-2 w-[80px] text-center">Fruits</span>
                </div>
                <div class="text-card text-center py-4">
                    <h4 class="text-[#45595b] font-[600] text-[20px]">${title[i]}</h4>
                    <p class="text-[#747d88]  pt-2 w-[90%] mx-auto">${text[i]}</p>
                </div>
                <div class="button-card flex items-center justify-around pb-4">
                    <p class="text-[#45595b] font-[700] text-[1.25rem]">${price[i]} / kg</p>
                    <button class="text-[#81c408] border border-[#ffb524] rounded-3xl p-2 font-[600] hover:bg-[#ffb524] hover:text-white hover:ease-in hover:duration-300"> 
                    <i class="fa-solid fa-bag-shopping text-[#81c408] font-[900]"></i> Add to card</button>
                </div>

            </div>`
}
let vgcards = document.getElementById('vgcards')
let imgs = ['https://themewagon.github.io/fruitables/img/vegetable-item-5.jpg', 'https://themewagon.github.io/fruitables/img/vegetable-item-6.jpg', 'https://themewagon.github.io/fruitables/img/vegetable-item-1.jpg', 'https://themewagon.github.io/fruitables/img/vegetable-item-4.jpg']
let p1 = ['Potatoes', 'Parsely', 'Tomatoes', 'Bell Papper']
for (let i = 0; i < 4; i++) {
    vgcards.innerHTML += `
            <div class="vg-card w-[300px] border border-[#81c408] rounded-xl overflow-hidden mx-auto shrink-0 hover:shadow-2xl  hover: shadow-black/80 ease-in-out duration-300 ">
                <div class="img-card relative hover:scale-110 duration-400 ease-in-out">
                    <img src="${imgs[i]}" alt="">
                    <span class="bg-[#81c408] text-white p-2 rounded-xl absolute top-2 right-2">Vegetable</span>

                </div>
                <div class="text py-3">
                    <div class="ml-4">
                        <h4 class="text-[#45595b] text-[20px] font-[600]">${p1[i]}</h4>
                        <p class="text-[#747d88] text-[1rem] py-2">Lorem ipsum dolor sit amet consectetur adipisicing elitsed doeiusmod teincididunt</p>

                    </div>

                    <div class="foot-card flex items-center justify-around pb-4">
                        <p class="text-[#45595b] font-[700] text-[18px]">$7.99 / kg</p>

                        <button
                            class="text-[#81c408] border border-[#ffb524] rounded-3xl p-2 font-[600] hover:bg-[#ffb524] hover:text-white hover:ease-in hover:duration-300">
                            <i class="fa-solid fa-bag-shopping text-[#81c408] font-[900]"></i> Add to card</button>
                    </div>
                </div>
            </div>
    `
}
let best = document.getElementById("best");

let productTitle3 = [
  "Organic Tomato",
  "Organic Tomato",
  "Organic Tomato",
  "Organic Tomato",
  "Organic Tomato",
  "Organic Tomato",
];
let productImg3 = [
  "https://themewagon.github.io/fruitables/img/best-product-1.jpg",
  "https://themewagon.github.io/fruitables/img/best-product-2.jpg",
  "https://themewagon.github.io/fruitables/img/best-product-3.jpg",
  "https://themewagon.github.io/fruitables/img/best-product-4.jpg",
  "https://themewagon.github.io/fruitables/img/best-product-5.jpg",
  "https://themewagon.github.io/fruitables/img/best-product-6.jpg",
];
let productPrice3 = ["3.12", "3.12", "3.12", "3.12", "3.12", "3.12"];

best.innerHTML = productTitle3
  .map(
    (productTitle3, i) =>
      `<div class="flex items-center justify-between p-[24px] bg-[#f4f6f8] rounded-2xl">
                <div class="px-[12px]">
                  <img src="${productImg3[i]}"alt=""class="rounded-[50%] w-[145px]"/>
                </div>
                <div class="px-[12px] text-left">
                  <p class="text-[20px] text-[#45595b] font-medium">
                    ${productTitle3}
                  </p>
                  <div>
                    <i class="fa-solid fa-star text-[#81c408]"></i>
                    <i class="fa-solid fa-star text-[#81c408]"></i>
                    <i class="fa-solid fa-star text-[#81c408]"></i>
                    <i class="fa-solid fa-star text-[#81c408]"></i>
                    <i class="fa-solid fa-star text-[#747d88]"></i>
                  </div>
                  <p class="mb-[16px] text-[#45595b] text-[22px] font-bold">
                    ${productPrice3[i]} $
                  </p>
                  <a
                    href=""
                    class="whitespace-nowrap hover:bg-[#ffb524] hover:text-white duration-300 border border-[#ffb524] font-medium rounded-4xl px-[10px] py-[6px] text-primary text-[#81c408]"
                    ><i class="fa-solid fa-bag-shopping mr-2 text-[#81c408]"></i
                    >Add to cart</a
                  >
                </div>
              </div>`,
  )
  .join("");
