let box = document.getElementById('cisla-box');

let nazevTlacitka = ['%', 'CE', 'C', '<-', '1/x', 'x^2', '√x', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+','+/-', '0', ',', '=' ]


for (let i = 1; i <= 24; i++) {
    let btn = document.createElement('button');
    btn.textContent = nazevTlacitka[i-1];
    btn.id = nazevTlacitka[i-1] 
    box.appendChild(btn); 

    
    if (i > 0 && i % 4 === 0) {
        let breakTag = document.createElement('br');
        box.appendChild(breakTag);}
}