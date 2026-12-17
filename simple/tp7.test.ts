/* 
Ecrivez seChevauchent et testez les cinq cas. Puis prouvez par un test que deux reservations 
simultanees passent toutes les deux sans contrainte, et qu'une seule passe avec contrainte

*/

import { test } from "node:test"; import assert from "node:assert/strict";
import { seChevauchent as s, Agenda } from "./tp7";

test("les cinq cas", () => {
    assert.equal(s({ debut: 10, fin: 11}, { debut: 10, fin: 11 }), true); // indentiques
    assert.equal(s({ debut: 10, fin: 11}, { debut: 10.5, fin: 11.5 }), true); // partiel
    assert.equal(s({ debut: 10, fin: 12}, { debut: 10.5, fin: 11 }), true); // inclus
    assert.equal(s({ debut: 10, fin: 11}, { debut: 11, fin: 12 }), false); // contigus
    assert.equal(s({ debut: 8, fin: 9}, { debut: 14, fin: 15 }), false); // disjoints
    
});
const deux = async (a: Agenda) => Promise.all([a.reserver({ debut: 10, fin: 11}), a.reserver({
    debut: 10, fin: 11
})]);
test("Sans contrainte: Deux reservations passent (le bug)", async () => {
    assert.deepEqual(await deux(new Agenda(false)), [true, true]);
});
test("Avec contrainte: Une seule reservation passe", async () => {
    assert.deepEqual((await deux(new Agenda(true))).sort(), [false, true]);
});
