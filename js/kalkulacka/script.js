let box = document.getElementById('cisla-box');
let displej = document.getElementById('displej');

let nazevTlacitka = ['%', 'CE', 'C', '<-', '1/x', 'x^2', '√x', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '+/-', '0', ',', '='];
let nazevFunkce  = ['procento', 'ce', 'c', 'zpet', 'prevrat', 'mocnina', 'odmocnina', 'deleno', '7', '8', '9', 'krat', '4', '5', '6', 'minus', '1', '2', '3', 'plus', 'negace', '0', 'carka', 'rovnase'];

let aktualniVystup = "0";
let prvniCislo = null;
let operace = null;



for (let i = 0; i < nazevTlacitka.length; i++) {
    let btn = document.createElement('button');
    let text = nazevTlacitka[i];
    let funkce = nazevFunkce[i];

    btn.textContent = text;
    btn.id = funkce;

    // Přidání reakce na kliknutí
    btn.addEventListener('click', function() {
        zpracujKlik(funkce, text);
    });

    box.appendChild(btn); 

   

    if ((i + 1) % 4 === 0) {
        let breakTag = document.createElement('br');
        box.appendChild(breakTag);
    }
}


// Funkce, která řídí chování kalkulačky
function zpracujKlik(funkce, hodnota) {
    // 1. Pokud je to číslo nebo desetinná čárka
    if (!isNaN(hodnota) || hodnota === ',') {
        if (hodnota === ',') hodnota = '.'; 
        
    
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
        aktualniVystup = aktualniVystup.slice(0, -1); // Odstraní poslední znak
        if (aktualniVystup === "" || aktualniVystup === "-") {
            aktualniVystup = "0";
        }
        displej.value = aktualniVystup;
    }

    else if (funkce === 'mocnina') {
        let cislo = parseFloat(aktualniVystup);
        let vysledek = cislo * cislo; // Nebo Math.pow(cislo, 2)
        aktualniVystup = vysledek.toString();
        displej.value = aktualniVystup;
    }
   
    else if (funkce === 'odmocnina') {
        let cislo = parseFloat(aktualniVystup);
        if (cislo < 0) {
            displej.value = "Chyba"; // Odmocnina ze záporného čísla neexistuje
            aktualniVystup = "0";
        } else {
            let vysledek = Math.sqrt(cislo);
            aktualniVystup = vysledek.toString();
            displej.value = aktualniVystup;
        }
    }

    else if (funkce === 'prevrat') {
        let cislo = parseFloat(aktualniVystup);
        if (cislo === 0) {
            displej.value = "Chyba";
            aktualniVystup = "0";
        } else {
            let vysledek = 1 / cislo;
            aktualniVystup = vysledek.toString();
            displej.value = aktualniVystup;
        }
    }
   
    else if (funkce === 'negace') {
        let cislo = parseFloat(aktualniVystup);
        aktualniVystup = (cislo * -1).toString();
        displej.value = aktualniVystup;
    }

    else if (funkce === 'procento') {
        let cislo = parseFloat(aktualniVystup);
        aktualniVystup = (cislo / 100).toString();
        displej.value = aktualniVystup;
    }

    else if (funkce === 'plus' || funkce === 'minus' || funkce === 'krat' || funkce === 'deleno') {
        prvniCislo = parseFloat(aktualniVystup);
        operace = funkce;
        aktualniVystup = "0";
    }
    
    else if (funkce === 'rovnase') {
        if (operace !== null && prvniCislo !== null) {
            let druheCislo = parseFloat(aktualniVystup);
            let vysledek = 0;

            if (operace === 'plus') vysledek = prvniCislo + druheCislo;
            if (operace === 'minus') vysledek = prvniCislo - druheCislo;
            if (operace === 'krat') vysledek = prvniCislo * druheCislo;
            if (operace === 'deleno') {
                vysledek = druheCislo !== 0 ? prvniCislo / druheCislo : "Chyba";
            }

            displej.value = vysledek;
            aktualniVystup = vysledek.toString();
            operace = null;
            prvniCislo = null;
        }
    }
}