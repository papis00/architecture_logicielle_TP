/*
Enonce: ecrvez Reservation.creer(salle, heure): salle non vide, heure entiere entre 8 et 19. 
prouvez par des tests qu'un cas invalide leve une erreur.
*/

import { test } from "node:test"; import assert from "node:assert/strict";
import { Reservation } from "./tp5";

test("une reservation valide existe", () => assert.equal(Reservation.creer("A", 10).heure, 10));
test("une reservation invalide ne peut pas exister ", () => {
    assert.throws(() => Reservation.creer("", 10), /salle/);
    assert.throws(() => Reservation.creer("A", 23), /heure/);
    assert.throws(() => Reservation.creer("A", 10.5), /heure/);
});