const colors = [
  "green",
  "yellow",
  "blue",
  "violet",
  "pink",
  "red",
  "rgba(133,122,200)",
  "#f15025",
  "black",
  "purple",
  "gray",
  "aqua",
  "blueviolet",
  "azure",
  "bisque",
];

const clickMe = document.getElementById("btn");

const color = document.querySelector(".color");

btn.addEventListener("click", function () {
  // Let's get a random number btn (colors.lenght-0) in the array to help us select the colors we want inside the array. ie.colors[]

  const randomNumber = getRandomNumber(); // this will store the  values in the array inside randomNumber. this is called array index.

  document.body.style.backgroundColor = colors[randomNumber];

  color.textContent = colors[randomNumber];

  /* make it more interesting where we will get a random number 
  to pick colors when ever we click on 'click Me. Do that by 
  generating a property called Math.random(). let's create a 
  function called getRandomNumber and call or invoke it inside randomNumber.*/

  /* Math.random generates numbers btn 0-0.99999 but doesn't 
  reach 1. Since we are looking for values between [colors.lenght-1], 
  in the array, by so doing we will get 0.something and 
  3.something and it won't reach 4 ie the values in the 
  array because of the Math.random since it doesn't run uo to 1*/

  // by so doing let's multiply Math.random by the lenght of values in array
  // let's use another property called math.floor to run the numbers 
  // down to a constant whole number eg 0,1,2,3,4,5,6 etc.

  function getRandomNumber() {
    return Math.floor(Math.random() * colors.length);
  }
});
