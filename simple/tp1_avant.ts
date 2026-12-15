// tout est melange: HTTP, regles, base de donnees, email

// Enonce: A partir de tp1_avant.ts, creez un service qui porte les trois regles (horaire entre 8h et 19h, 
// 2 reservations maximum par membre, salle libre), un Repo defini par le metier, une implementation en memoire,
// et un controleur qui ne fait que traduire. Le comportement doit rester identique

// ---- Indices --------

// - Commencez par ecrire l'interface Repo: quelles questions le metier pose-t-il a la base ?
// - Le service renvoie { ok: false, raison: "quota"}, pas un code 422
// - pour le controleur: une petite table raison -> code 

const BASE: { salle: string; heure: number, member: string}[] = [];

export function reserver(req: {user?: string; body: {salle: string; heure: number }}) {
    if (!req.user) return { code: 401 };    // HTTP

    if (req.body.heure < 8 || req.body.heure  >19) return { code: 422 }; //regle

    const deja = BASE.filter(r => r.member === req.user).length;     // base
    if (deja >= 2) return { code: 422 };   // regle

    if (BASE.some(r => r.salle === req.body.salle && r.heure === req.body.heure))
        return { code: 409 }    // regle + base 

    BASE.push({ salle: req.body.salle, heure: req.body.heure, member: req.user });
    console.log("mail envoye a " + req.user);     //email
    return { code: 201 };
}



// Presentation (parle HTTP, ne decide rien)  ---->  Metier (les regles, le coeur) <-------- Persistance (lit et ecrit, sans regle)