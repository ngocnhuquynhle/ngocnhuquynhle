// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.
// submit button logic
const submitBtn = document.getElementById("submit-button");
const contactMain = document.querySelector(".contact main");

submitBtn.addEventListener("click", (event) => {
    event.preventDefault(); // stops the form from reloading the page

    // Create thank you message
    const message = document.createElement("p");
    message.textContent = "Thank you for your message";
    message.style.fontSize = "24px";

    // Replace everything inside the contact main with message
    contactMain.innerHTML = "";
    contactMain.appendChild(message);
});
