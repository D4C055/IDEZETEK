function kozmondasok() {

    const kozmondas = [
        "Okos enged, szamár szenved.",
        "Ki mint köszön, úgy fogadják.",
        "Ki mint vet, úgy arat.",
        "Az ingyen jöttnek ne keress hibát.",
        "A kísértés nagy úr.",
        "A vér nem válik vízzé.",
        "Amilyen a fa, olyan a gyümölcse.",
        "A látszat gyakran csal.",
        "Sok munka, kevés haszon.",
        "Más szemében a szálkát is meglátja."
    ]
    const doboz = document.querySelector("#doboz")
    doboz.textContent = ""

    let index = 0;

    idozito = setInterval(() => {
        if (index < kozmondas.length) {
            const mondas = document.createElement("p");
            mondas.classList.add("uzenetKartya");
            mondas.textContent = `#${index + 1} - ${kozmondas[index]}`;
            doboz.appendChild(mondas);
            index++;
        } else {
            clearInterval(idozito);
        }
    }, 3000);
}