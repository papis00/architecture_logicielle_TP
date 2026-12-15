import { Reservation, ReservationRepository } from "../metier/ReservationRepository";
import { Notificateur } from "../metier/Notificateur";

export class InMemoryReservationRepository implements ReservationRepository {
    constructor(private lignes: Reservation[] = []) {};

    async confirmeesPourSalle(salleId: string) {
        return this.lignes.filter(r => r.salleId === salleId && r.statut === "confirmee");
    }

    async reservationsAVenirDuMembre(membreId: string) {
        const maintenant = new Date();
        return this.lignes.filter(r => 
            r.membreId === membreId && r.statut === "confirmee" &&
            r.debut > maintenant
        );
    }

    async enregistrer(r: Reservation) {
        this.lignes.push(r);
    }
}

export class NotificateurEspion implements Notificateur {
    public envoyees: Reservation[] = [];
    async confirmationCreee(r: Reservation) {
       this.envoyees.push(r); 
    }

}