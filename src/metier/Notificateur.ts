import { Reservation } from "./ReservationRepository";

export interface Notificateur {
    confirmationCreee(r: Reservation): Promise<void>;
}