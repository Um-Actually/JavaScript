const jsondb = require('simple-json-db');
const db = new jsondb('./data/maily.json');


if(!db.has('maily')) {
    db.set('maily', []);
    db.sync();
}

const express = require('express');
const app = express();
const port = 8000;


app.use(express.static('public'));
app.use(express.json());

app.post('/subscribe', (req, res) => {
   
    const nova_adresa = req.body.adresa;

    let adresy = db.get('maily'); 

    if(!adresy.includes(nova_adresa)) {
        adresy.push(nova_adresa);
        db.set('maily', adresy); 
        db.sync(); 
    }
    else {
        adresy = adresy.filter((adresa) => adresa !== nova_adresa);
        db.set('maily', adresy);
        db.sync();

    }

    res.json(adresy);
});


app.post('/unsubscribe', (req, res) => {
   
    const nova_adresa = req.body.adresa;

    let adresy = db.get('maily'); 

    adresy = adresy.filter((adresa) => adresa !== nova_adresa);
    
    db.set('maily', adresy);
    db.sync();
    res.json(adresy);

});


app.listen(port, () => {
  console.log(`Server běží na http://localhost:${port}`);
});