const warsztaty = [
  { nazwa: 'Git', limit: 12, zapisy: 11 },
  { nazwa: 'API', limit: 10, zapisy: 9 },
  { nazwa: 'HTML', limit: 16, zapisy: 14 },
  { nazwa: 'Python', limit: 14, zapisy: 12 }
];

function wolneMiejscaLiczba(limit, zapisy) {
  return limit - zapisy;
}

const wierszeWarsztatow = document.getElementById('warsztaty');
let sumaLimit = 0;
let sumaZapisy = 0;
let sumaWolne = 0;

for (const warsztat of warsztaty) {
  const wolne = wolneMiejscaLiczba(warsztat.limit, warsztat.zapisy);
  const wiersz = document.createElement('tr');
  const komorkaNazwa = document.createElement('td');
  komorkaNazwa.textContent = warsztat.nazwa;

  if (wolne === 1) {
    wiersz.className = 'ostatnie';
    const znacznik = document.createElement('span');
    znacznik.className = 'znacznik';
    znacznik.textContent = 'ostatnie miejsce';
    komorkaNazwa.appendChild(znacznik);
  }

  wiersz.appendChild(komorkaNazwa);
  for (const wartosc of [warsztat.limit, warsztat.zapisy, wolne]) {
    const komorka = document.createElement('td');
    komorka.textContent = wartosc;
    wiersz.appendChild(komorka);
  }
  wierszeWarsztatow.appendChild(wiersz);

  sumaLimit += warsztat.limit;
  sumaZapisy += warsztat.zapisy;
  sumaWolne += wolne;
}

document.getElementById('suma-limit').textContent = sumaLimit;
document.getElementById('suma-zapisy').textContent = sumaZapisy;
document.getElementById('suma-wolne').textContent = sumaWolne;
