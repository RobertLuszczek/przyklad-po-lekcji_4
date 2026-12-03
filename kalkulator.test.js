const test = require('node:test');
const assert = require('node:assert/strict');
const { policzKartki } = require('./kalkulator.js');

test('8 uczestników po 2 kartki', () => {
  assert.strictEqual(policzKartki('8', '2'), 'Potrzebujemy 16 kartek.');
});

test('0 uczestników', () => {
  assert.strictEqual(policzKartki('0', '2'), 'Nie trzeba drukować kartek.');
});

test('16 uczestników (górna granica)', () => {
  assert.strictEqual(policzKartki('16', '1'), 'Potrzebujemy 16 kartek.');
});

test('17 uczestników (za dużo)', () => {
  assert.strictEqual(
    policzKartki('17', '2'),
    'Podaj od 0 do 16 uczestników i dodatnią całkowitą liczbę kartek na osobę.'
  );
});

test('ułamek uczestników', () => {
  assert.strictEqual(
    policzKartki('2.5', '2'),
    'Podaj od 0 do 16 uczestników i dodatnią całkowitą liczbę kartek na osobę.'
  );
});

test('puste pole uczestników', () => {
  assert.strictEqual(
    policzKartki('', '2'),
    'Podaj od 0 do 16 uczestników i dodatnią całkowitą liczbę kartek na osobę.'
  );
});

test('0 kartek na osobę', () => {
  assert.strictEqual(
    policzKartki('5', '0'),
    'Podaj od 0 do 16 uczestników i dodatnią całkowitą liczbę kartek na osobę.'
  );
});

test('ujemna liczba uczestników', () => {
  assert.strictEqual(
    policzKartki('-1', '2'),
    'Podaj od 0 do 16 uczestników i dodatnią całkowitą liczbę kartek na osobę.'
  );
});
