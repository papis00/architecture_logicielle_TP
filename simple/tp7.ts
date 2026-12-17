export type Creneau = { debut: number; fin: number };  // heures, ex. 10 -> 11

// Deux creneaux se chevauchent si chacun commence avant la fin de l'autre (inegalites strictes)
export const seChevauchent = (a: Creneau, b: Creneau) => a.debut < b.fin && b.debut < a.fin;

// concurrence: "verifier puis ecrire" n'est pas atomique
export class Agenda {
    private pris: Creneau[] = [];

    constructor(private contrainte: boolean) {}

    async reserver(c: Creneau): Promise<boolean> {
        const libre = !this.pris.some(p => seChevauchent(p, c));  // 1. je verifie
        await new Promise<void>(r => setTimeout(r, 0)); // 2. je laisse passer un peu de temps (l'autre requete passe ici)
        if (this.contrainte && this.pris.some(p => seChevauchent(p, c))) return false; // 3. je verifie encore dernier rempart
        if (!libre) return false;
        this.pris.push(c);
        return true;
    }
}

/**
 Deux creneaux se chevauchent si chacun commence avant la fin de l'autre. Strict, par large, sinon on ne peut plus reserver a la suite
 A bien note: meme avec regle, si deux demandes arrivent en meme temps elles peuvent toutes deux passer. La base doit etre le dernier
 rempart, avec une contrainte.
 */