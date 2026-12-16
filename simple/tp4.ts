// le prestataire impose son API (on ne peut pas la modifier)

export class SmsFlash { envoyer(numero: string, texte: string): number { return numero ? 0 : 1; }}
// 0 = succes

// ce dont notre metier a besoin ( defini par nous)

export interface Notificateur { prevenir(membre: string, message: string): void }

// L'ADAPTATEUR: traduit notre besoin vers l'API imposee
export class NotificateurSms implements Notificateur {
    constructor(private client: SmsFlash, private numeroDe: (membre: string) => string ) {}
    prevenir(membre: string, message: string) {
        const code = this.client.envoyer(this.numeroDe(membre), message);
        if (code !== 0 ) throw new Error("SMS non envoye");
    }
}