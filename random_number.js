// =====================================================================
// random_number.js
// =====================================================================

function getRandomNumber() {

  const number =
    Math.floor(Math.random() * 3) + 1;

  return number;
}


module.exports = getRandomNumber();