// Racine de composition
// composition.ts : seul endroit qui assemble les objets concrets

import { ReservationService } from "./metier/ReservationService";
import { ReservationController } from "./presentation/reservationController";

const repo = new SqlReservationRepository(database);
const notificateur = new NotificateurMailZen(mailZenClient, emailDe);
const service = new ReservationService(repo, notificateur)
const controller = new ReservationController(service)