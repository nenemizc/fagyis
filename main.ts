import rl from 'node:readline/promises';
import { Fagylaltfajta, type Jegkrem } from './Jegkrem.js';
import fs from 'node:fs';

const jegkremek: Jegkrem[] = [
  {
    fajta: Fagylaltfajta.Vanilia,
    ar: 300,
    mennyiseg: 0.9,
  }
]

const idk = fs.readFileSync('fagyi.json');
const data = JSON.parse(idk.toString());

for (const item of data){
  jegkremek.push(item);
}

const readline = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ar = parseInt(await readline.question('Mennyi az ára? '));
const mennyiseg = parseFloat(await readline.question('Mennyi liter? '));
const jegkrem2: Jegkrem = {
    fajta: Fagylaltfajta.Pisztacia,
    mennyiseg: mennyiseg,
    ar: ar
}
jegkremek.push(jegkrem2);

for (const item of jegkremek){
  console.log(item);
}

fs.writeFileSync('fagyi.json',JSON.stringify(jegkremek));

readline.close();

