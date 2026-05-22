// //1
// const value1 = 50;
// const value2 = 40;

// function calculateDifference(a, b) {
//   console.log(a - b);
// }

// calculateDifference(value1, value2);

// //2
// const userType = document.getElementById("change_event");
// userType.addEventListener("change", () => {
//   console.log(userType.value);
// });

// const btnClick = document.querySelector(".listen_click");

// btnClick.addEventListener("click", () => {
//   console.log("clicked");
// });

//3
// const names = [
//   "gio",
//   "mari",
//   "salome",
//   "luka",
//   "dato",
//   "anastasia",
//   "irakli",
//   "tamari",
//   "saba",
//   "giorgi",
//   "nino"
// // ];

// // for (let i = 0; i< array.length; i++) {
// //     const element = array[i];

// // }

// const fruits = [
//   "apple",
//   "kiwi",
//   "banana",
//   "fig",
//   "mango",
//   "pear",
//   "watermelon",
//   "plum",
//   "grape",
//   "peach",
//   "lime",
// ];

// const shortwords = fruits.filter((i) => i.length < 6);
// console.log(shortwords);

// const shortwords = [];
// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
//   if (fruits[i].length < 6) {
//     console.log(fruits[i]);
//     shortwords.push(fruits[i]);
//   }
// }

// shortwords.unshift("tkemali");
// console.log(shortwords);
// shortwords.push("wabli");
// console.log(shortwords);

// // thirdArray.sort((a, b) => b - a);

// // thirdArray.forEach((element) => {
// //   console.log(element);
// // });

// // window.addEventListener("load", () => {
// //   console.log("Page loaded successfully");
// // });

// // const interval = setInterval(() => {
// //   for (let i = 10; i >= 1; i--) {
// //     console.log(i);
// //   }
// // }, 2000);

// let prices = [120, 55, 300, 80, 45, 210, 18, 95, 400];

// const newarray = prices.filter((a) => a < 100);
// console.log(newArr);

// let firstArray = [12, -3, 7, 0, 25];
// let secondArray = [5, 18, -1, 9, 2];

// let thirdArray = [...firstArray, ...secondArray];
// console.log(thirdArray);
// thirdArray.sort((a, b) => a - b);
// console.log(thirdArray);

// for (const element of thirdArray) {
//   console.log(element);
// }

// //4

// window.addEventListener("load", () => {
//   console.log("Website is ready");
// });

//6

const container = document.querySelector(".container");

async function getPostInfo() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/comments?_limit=3",
    );
    console.log(response);
    const data = await response.json();
    console.log(data);
    render(data);
  } catch (error) {
    console.log(error);
  }
}

getPostInfo();

function render(info) {
  info.forEach((post) => {
    console.log(post);
    container.innerHTML += `<div class="container">
      <div class="user">
        <span class="name">${post.name}</span>
        <p class="email">${post.email}</p>
      </div>
    </div>`;
  });
}
