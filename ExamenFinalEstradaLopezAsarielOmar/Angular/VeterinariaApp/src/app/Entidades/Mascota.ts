export class MascotaRequest {
    nombre !: string;
    raza !: string;
    edad !: number;
    razonCita !: string;
    clienteId !: number;
    responsableId !: number;
    veterinariaId !: number;
}

export class MascotaResponse {
    idMascota !: number;
    nombre !: string;
    raza !: string;
    edad !: number;
    razonCita !: string;
    cliente !: {
        idCliente: number;
        nombre: string;
        direccion: string;
        contacto: string;
    };
    responsable !: {
        idResponsable: number;
        nombre: string;
        contacto: string;
        veterinariaId: number;
    };
    veterinaria !: {
        idVeterinaria: number;
        nombre: string;
        direccion: string;
        telefono: string;
    };
}