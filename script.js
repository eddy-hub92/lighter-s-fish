const messages = [
    "Karibu ELF - Dagaa Bora!",
    "order sasa upate kwa bei nafuu!",
    "Tunapatikana nchi nzima!",
    "Lishe bora kwa familia yako!"
];

let index = 0;

function changeOffer(){
    document.getElementById("offer").textContent = messages[index];
    index = (index + 1) % messages.length;
}

setInterval(changeOffer, 3000);
changeOffer();