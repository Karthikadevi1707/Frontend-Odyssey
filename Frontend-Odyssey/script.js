function goToTips() {
    document.getElementById("tips")
        .scrollIntoView({
            behavior: "smooth"
        });
}

function showMessage() {

    alert("Welcome! Start your Digital Detox Journey today.");

}

/* CONTACT FORM SUBMIT */

document
.getElementById("contactForm")
.addEventListener("submit", function(event) {

event.preventDefault();

let name =
document.getElementById("name").value;

alert(
"Thank you " +
name +
"! Your message has been sent."
);

this.reset();

});