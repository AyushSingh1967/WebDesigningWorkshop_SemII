
let heading = document.getElementById(mainHeading);
let paragraph = document.getElementById("Paragraph");
let input = document.getElementById("input");

let fontsize = 16;

document.getElementById("changeheading").addEventListener("click", function()  {
    if (input.value !== "") {
        heading.innerHTML = input.value;
    }
});

document.getElementById("showhideparagraph").addEventListener("click", function()  {
    if (paragraph.style.display === "none") {
        paragraph.style.display = "block";
    } else {
        paragraph.style.display = "none";
    }
});

document.getElementByID("reset").addEventListener("click", function()  {
    heading.innerHTML = "Welcome to JAvaScript LAB";
    paragraph.style,display
