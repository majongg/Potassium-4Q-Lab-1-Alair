const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let user = PARAMS.get("user");
    document.getElementById("greetings").innerText = `Hello, ${user}`;

    let cookie = PARAMS.get("cookie");
    document.getElementById("cookie").innerText = `You bought ${cookie} cookies.`;

    let dutchmill = PARAMS.get("dutchmill");
    document.getElementById("dutchmill").innerText = `You bought ${dutchmill} dutchmill.`;

    let payment = PARAMS.get("payment");
    document.getElementById("payment").innerText = `Your Payment is ${payment} PHP.`;

    let totalAmount = ((40)*cookie) + ((35)*dutchmill);

    let change = (payment) - (totalAmount);

    if (totalAmount > payment) {
        change = "You don't have enough money!";
    }else 
    {
        change=`Your change is ${change}PHP.`;
    }
      document.getElementById("change").innerText = `${change}`;
}