function calcTables() {
    var numGuests = prompt("How many guests?");
    var numTables = prompt("How many tables?");

    var cntPpl = Math.floor (numGuests / numTables);
    var cntRem = numGuests % numTables;

  let txtRes = document.getElementById("banner");
  if (cntRem > 0) {
  txtRes.innerHTML = "To seat " + Number(numGuests) + " guests at " + Number(numTables) +
    " tables, you would need: " + Number(cntRem) + " tables of " + Number(cntPpl + 1) +
    " guests and " + Number(numTables - cntRem) + " tables of " + Number(cntPpl) + " guests.";
  } else {
    txtRes.innerHTML = "To seat " + Number(numGuests) + " at " + Number(numTables) +
    " you would need " + Number(numTables) + " tables of " + Number(cntPpl) + " guests.";
  }
}