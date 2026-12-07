let box = document.getElementById('cisla-box');
let displej = document.getElementById('displej');

let nazevTlacitka = ['%', 'CE', 'C', '<-', '1/x', 'x^2', '√x', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '+/-', '0', ',', '='];
let nazevFunkce  = ['procento', 'ce', 'c', 'zpet', 'prevrat', 'mocnina', 'odmocnina', 'deleno', '7', '8', '9', 'krat', '4', '5', '6', 'minus', '1', '2', '3', 'plus', 'negace', '0', 'carka', 'rovnase'];

let aktualniVystup = "0"; 
let prvniCislo = null;   
let operace = null;        
let novaVstupniHodnota = false; 

for (let i = 0; i < nazevTlacitka.length; i++) {
    let btn = document.createElement('button');
    let text = nazevTlacitka[i];
    let funkce = nazevFunkce[i];

    btn.textContent = text;
    btn.id = funkce;

    btn.addEventListener('click', function() {
        zpracujKlik(funkce, text);
    });

    box.appendChild(btn); 

    if ((i + 1) % 4 === 0) {
        let breakTag = document.createElement('br');
        box.appendChild(breakTag);
    }
}

function zpracujKlik(funkce, hodnota) {
   
    if (!isNaN(hodnota) || hodnota === ',') {
        if (hodnota === ',') hodnota = '.'; 
        
        if (novaVstupniHodnota) {
            aktualniVystup = "0";
            novaVstupniHodnota = false;
        }

        if (hodnota === '.' && aktualniVystup.includes('.')) return;

        if (aktualniVystup === "0" && hodnota !== '.') {
            aktualniVystup = hodnota;
        } else {
            aktualniVystup += hodnota;
        }
        displej.value = aktualniVystup;
    }

    else if (funkce === 'c' || funkce === 'ce') {
        aktualniVystup = "0";
        prvniCislo = null;
        operace = null;
        displej.value = "0";
    }

    else if (funkce === 'zpet') {
        aktualniVystup = aktualniVystup.slice(0, -1);
        if (aktualniVystup === "" || aktualniVystup === "-") {
            aktualniVystup = "0";
        }
        displej.value = aktualniVystup;
    }

    else if (funkce === 'plus' || funkce === 'minus' || funkce === 'krat' || funkce === 'deleno') {
        let cislo = parseFloat(aktualniVystup);

        if (prvniCislo !== null && operace !== null && !novaVstupniHodnota) {

            prvniCislo = spocti(prvniCislo, cislo, operace);
            displej.value = prvniCislo;
        } else {
            prvniCislo = cislo;
        }

        operace = funkce;
        novaVstupniHodnota = true;
    }
    // 5. Výpočet (=)
    else if (funkce === 'rovnase') {
        if (operace !== null && prvniCislo !== null) {
            let druheCislo = parseFloat(aktualniVystup);
            let vysledek = spocti(prvniCislo, druheCislo, operace);

            displej.value = vysledek;
            aktualniVystup = vysledek.toString();
            prvniCislo = null;
            operace = null;
            novaVstupniHodnota = true;
        }
    }

    else if (funkce === 'mocnina' || funkce === 'odmocnina' || funkce === 'prevrat' || funkce === 'negace' || funkce === 'procento') {
        let cislo = parseFloat(aktualniVystup);
        let vysledek = 0;

        if (funkce === 'mocnina') vysledek = cislo * cislo;
        else if (funkce === 'odmocnina') {
            if (cislo < 0) { displej.value = "Chyba"; return; }
            vysledek = Math.sqrt(cislo);
        }
        else if (funkce === 'prevrat') {
            if (cislo === 0) { displej.value = "Chyba"; return; }
            vysledek = 1 / cislo;
        }
        else if (funkce === 'negace') vysledek = cislo * -1;
        else if (funkce === 'procento') vysledek = cislo / 100;

        vysledek = Number(vysledek.toFixed(10));
        aktualniVystup = vysledek.toString();
        displej.value = aktualniVystup;
        novaVstupniHodnota = true;
    }
}


function spocti(a, b, op) {
    let vysledek = 0;
    if (op === 'plus') vysledek = a + b;
    if (op === 'minus') vysledek = a - b;
    if (op === 'krat') vysledek = a * b;
    if (op === 'deleno') {
        vysledek = b !== 0 ? a / b : "Chyba";
    }
    if (vysledek === "Chyba") return "Chyba";
    return Number(vysledek.toFixed(10));
}
