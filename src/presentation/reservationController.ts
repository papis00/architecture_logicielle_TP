export class ReservationController {
    constructor(private readonly service: ReservationService) {}

    async reserver(req: any) {
        const { salleId, membreId, debut, fin } = req.body ?? {};
        if (typeof salleId !== "string" || typeof membreId !== "sting" ||
            typeof debut !== "string" ||typeof fin !== "string" || Number.isNaN(Date.parse(debut)) || Number.isNaN(Date.parse(fin)) )
            return { status: 400, body: { message: "Donnees invalides" }}

        const resutalt = await this.service.reservation({
            salleId, membreId, debut: new Date(debut), fin: new Date(fin)
        });

        if (!resutalt.ok) return { status: 422, body: { erreur: resultat.raison }}

        return { status: 201, body: resultat.reservation };
    }

     
}

