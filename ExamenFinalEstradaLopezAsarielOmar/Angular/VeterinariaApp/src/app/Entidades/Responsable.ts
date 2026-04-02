export class Responsable {
    idResponsable !: number;
    nombre !: string;
    contacto !: string;
    veterinariaId !: number;
}

export class ResponsableResponse {
    idResponsable !: number;
    nombre !: string;
    contacto !: string;
    veterinaria !: {
        idVeterinaria: number;
        nombre: string;
        direccion: string;
        telefono: string;
    };
}