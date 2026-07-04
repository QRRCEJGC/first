function checkDate(){

    const correctDate = "06/05/2026"; // Change to your monthsary date

    const userDate = document.getElementById("date").value.trim();

    const message = document.getElementById("message");

    if(userDate === correctDate){

        message.style.color = "#fff";
        message.innerHTML = "💕 Correct! Opening your surprise...";

        setTimeout(() => {
            window.location = "home.html";
        }, 1500);

    }else{

        message.style.color = "#ffd9d9";
        message.innerHTML = "Sayoopppp. Try again, love ❤️";
    }
}
const input = document.getElementById("date");

input.addEventListener("input", function () {

    let value = this.value.replace(/\D/g, "");

    if (value.length > 2)
        value = value.slice(0, 2) + "/" + value.slice(2);

    if (value.length > 5)
        value = value.slice(0, 5) + "/" + value.slice(5, 9);

    this.value = value;

});
