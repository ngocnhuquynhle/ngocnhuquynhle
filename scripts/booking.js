/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded? 
// When do they need to be reset or updated?


/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!



/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.






/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.




// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.





/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value


/***Code by Nogc Nhu Quynh Le***/
/********* VARIABLES *********/
/********* VARIABLES *********/
var dailyRate = 35;
var dayCounter = 0;

var totalDisplay = document.getElementById('calculated-cost');
var clearBtn = document.getElementById('clear-button');
var halfBtn = document.getElementById('half');
var fullBtn = document.getElementById('full');

// Weekday buttons only
var dayButtons = Array.prototype.slice.call(
    document.querySelectorAll('#monday, #tuesday, #wednesday, #thursday, #friday')
);


/********* UPDATE TOTAL *********/
function updateTotal() {
    totalDisplay.textContent = dailyRate * dayCounter;
}


/********* DAY BUTTON CLICK HANDLER *********/
function handleDayClick() {

    // Add clicked visual
    this.classList.add('clicked');

    // Only count the day once
    if (!this.classList.contains('counted')) {
        this.classList.add('counted');
        dayCounter++;
    }

    updateTotal();
}


/********* ASSIGN CLICK HANDLER IN LOOP (NO WARNING) *********/
for (var i = 0; i < dayButtons.length; i++) {
    dayButtons[i].addEventListener('click', handleDayClick);
}


/********* CLEAR DAYS *********/
clearBtn.addEventListener('click', function () {

    dayCounter = 0;

    for (var i = 0; i < dayButtons.length; i++) {
        dayButtons[i].classList.remove('clicked');
        dayButtons[i].classList.remove('counted');
    }

    updateTotal();
});


/********* HALF-DAY RATE *********/
halfBtn.addEventListener('click', function () {
    dailyRate = 20;
    halfBtn.classList.add('clicked');
    fullBtn.classList.remove('clicked');
    updateTotal();
});


/********* FULL-DAY RATE *********/
fullBtn.addEventListener('click', function () {
    dailyRate = 35;
    fullBtn.classList.add('clicked');
    halfBtn.classList.remove('clicked');
    updateTotal();
});
