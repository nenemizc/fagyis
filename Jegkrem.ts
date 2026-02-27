export enum Fagylaltfajta {
    Vanilia = 'Vanília',
    Csokolade = 'Csokoladé',
    Pisztacia = 'Pisztácia',
}

export interface Jegkrem{
    fajta: Fagylaltfajta;
    ar: number;
    mennyiseg: number;
}