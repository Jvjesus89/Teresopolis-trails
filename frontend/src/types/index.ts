export interface Trail {
    id: string;
    name: string;
    parkId: string;
    difficulty: 'fácil' | 'moderada' | 'difícil';
    distance: number; // km
    duration: number; // minutes
    elevation: number; // meters
    description: string;
    image: string;
    rating: number;
    reviewCount: number;
}

export interface Park {
    id: string;
    name: string;
    description: string;
    openingHours: string;
    location: string;
    image: string;
    contactPhone?: string;
    contactEmail?: string;
}

export interface Review {
    id: string;
    trailId: string;
    userId: string;
    userName: string;
    rating: number;
    comment: string;
    date: string;
}

export interface Event {
    id: string;
    trailId: string;
    title: string;
    description: string;
    date: string;
    type: 'manutenção' | 'evento especial' | 'alerta' | 'grupo de caminhada';
}

export interface User {
    id: string;
    name: string;
    email: string;
    favoriteTrails: string[];
}
