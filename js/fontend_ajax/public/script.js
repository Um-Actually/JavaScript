function klik() {
    let adresa = document.getElementById('mail').value;

    fetch('/subscribe', { 
        method: 'POST', 
        headers: {
            
            'Content-Type': 'application/json'
        },
     
        body: JSON.stringify({ adresa,})
    })
   
    .then(response => response.json()) 
   
    .then(data => {
      
        let kod = '<ul>';
        for (let i = 0; i < data.length; i++) {
            kod += `<li>${data[i]}</li>`;
        }
        kod += '</ul>';
        document.getElementById('vysledky').innerHTML = kod;
    });
}