/* hex colors consist of #, and 6 values. these 6 values can be from 0-9 and letters 6 letters added to these numbers to be 15. eg of hexcolor is #f15025  */

const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

const clickMe = document.getElementById("btn");

const color = document.querySelector(".color");

// Nb. in other to get a hex value we need the #, plus other 6 values. but we need to declare a variable to store the # inside and set a loop that run 6 times inside the array. we need to run it 6 times because we need only 6 values to form our hexcolor.
clickMe.addEventListener("click", function () {
  var hexColor = "#"; // use Let or var instead of const to avoid error.

  /* Now set a loop to generate the hexcolor in the array.Each time we run this loop we will get a random value from the array and add to the hexColor variable  */

  for (let i = 0; i < 6; i++) {
    hexColor += hex[getRandomNumber()];
  }

  color.textContent = hexColor; // inserting the hexcolor in the class color. ie textContent.

  document.body.style.backgroundColor = hexColor; //inserting the hexcolor in the body.
});

function getRandomNumber() {
  return Math.floor(Math.random() * hex.length);
}
