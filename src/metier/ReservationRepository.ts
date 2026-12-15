export type Reservation = {
    id: string;
    salleId: string;
    membreId: string;
    debut: Date;
    fin: Date;
    statut: "confirmee" | "annulee";
};

export interface ReservationRepository {
    confirmeesPourSalle(salleId: string): Promise<Reservation[]>;
    reservationsAVenirDuMembre(membreId: string): Promise<Reservation[]>;
    enregistrer(reservation: Reservation): Promise<void>;
}