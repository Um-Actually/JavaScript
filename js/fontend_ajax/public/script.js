function subscribe() {
    poslatAdresu('/subscribe');
}

function unsubscribe() {
    poslatAdresu('/unsubscribe');
}

function poslatAdresu(cesta) {
    const adresa = document.getElementById('mail').value;
    const vysledky = document.getElementById('vysledky');

    fetch(cesta, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ adresa })
    })
        .then(response => {
            if (!response.ok) {
                throw new Error(`Server odpověděl stavem ${response.status}`);
            }
            return response.json();
        })
        .then(adresy => {
            const seznam = document.createElement('ul');
            adresy.forEach(adresa => {
                const polozka = document.createElement('li');
                polozka.textContent = adresa;
                seznam.appendChild(polozka);
            });
            vysledky.replaceChildren(seznam);
        })
        .catch(error => {
            vysledky.textContent = error.message;
        });
}