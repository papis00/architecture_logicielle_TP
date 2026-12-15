/* 
refactoring, controleur, service metier, repository

======= Situation de depart ======================

Une fonction unique recoit une demande HTTP, verifie le role, controle les regles de reservation, consulte un tableau de reservations
et renvoie directement un code HTTP. Le meme controle du dimanche a ete recopie dans le parcours membre et dans le parcours accueil.

async function reserver(req: any, reservations: any[]) {
    if (!req.user) return { status: 401 }
    if (req.user.role !== "membre" && req.user.role !== "acceuil") return { status: 403 };

    const d = req.body;
    if (!d.salleId || !d.membreId || !d.debut || !d.fin) return { status: 400 };

    const debut = new Date(d.debut);
    const fin = new Date(d.fin);

    if (debut.getDay() === 0 || debut.getDay() === 6)  return { status: 422 };

    if (fin <= debut) return { status: 422 };
    if (reservations.some(r => r.salleId === d.salleId && r.statut === "confirmee" && debut < r.fin && r.debut < fin))
    return { status: 409 }

    reservations.push({ ...d, debut, fin, statut: "confirmee" });
    return { status: 201 }
}

Travail demande: 

- Identifier les lignes qui relevent de la presentation, du metier et de la persistance 
- creer un ReservationService qui porte les decisions metier
- Definir ReservationRepository dans le dossier metier, puis creer une implementation en memoire dans l'infrastructure
- creez un controleur qui ne fait que valider la forme des donnees appeler le service et traduire le resultat en reponse HTTP
- Faire passer les reservations du memebre et de l'accueil par le meme service. 



*/