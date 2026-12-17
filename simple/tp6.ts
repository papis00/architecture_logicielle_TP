export type Req = { user?: {nom: string; role: "membre" | "gerante" }; body?: unknown };
export type Rep = { code: number };
export type Handler = (r: Req) => Rep;
export type Middleware = (suivant: Handler) => Handler;

// qui es-tu ?
export const authentification: Middleware = suivant => req => req.user ? suivant(req) : { code: 401 };

export const exigerRole = (role: string): Middleware => suivant => req => 
    req.user?.role === role ? suivant(req) : { code: 403 }; // "as-tu le droit ?"

export const validerForme: Middleware = suivant => req => {
    const b = req.body as { salle?: unknown; heure?: unknown } | undefined;
    return typeof b?.salle === "string" && typeof b?.heure === "number" ? suivant(req) : { code: 400 };
};

// export const chaine = (...middlewares: Middleware[]) => (h: Handler): Handler => middlewares.reduceRight((acc, m) => m(acc), h); 

export const chaine = (...middlewares: Middleware[]) => {
    return (h: Handler): Handler => {
        return middlewares.reduceRight((acc, m) => m(acc), h);
    }
}

// Une route protegee: on l'ecrit une fois, on ne peut plus l'oublier

export const rapport = chaine(authentification, exigerRole("gerante"))(() => ({ code: 200 }));
export const reserver = chaine(authentification, validerForme)(() => ({ code: 201 }));