"use strict"
const szamok = [];

//1. feladat
for (let i = 0; i < 200; i++) {
    szamok.push(Math.floor(Math.random() * 2001 - 1000));
}
console.log(szamok);

//2. feladat
console.log(szamok.filter(x => x % 7 == 0).length);

//3-4. feladat
if (szamok.indexOf(szamok[0]) == szamok.lastIndexOf(szamok[0])) {
    console.log(`Egyszer szerepel a ${szamok[0]}`);
}
else{
    console.log(`Többször szerepel a ${szamok[0]}`);
}
if (szamok.includes(0) == false) {
    console.log("Nincs találat!");
}

//5. feladat
console.log("\n");
console.log(szamok);
console.log("\n");
let tomb = structuredClone(szamok);
tomb = tomb.filter(x => x < 0 && x % 3 == 0).map(x => Math.pow(x, 2));
tomb.forEach(x => console.log(`${Math.sqrt(x)} négyzete ${x}`));
console.log(tomb);
console.log("\n");

//6. feladat
const kilencszazVanE = szamok.some(x => x > 900 && x%2==0);
console.log(kilencszazVanE);