import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { map } from "rxjs";


@Injectable({
    providedIn: 'root'
})
//Servicio que accede a la información de la api de paises (flagcdn.com, sin API key).
export class PaisService{
    //URL con los códigos ISO y nombres en español de los paises.
    private url:string = "https://flagcdn.com/es/codes.json";
    //URL base de las imágenes de las banderas.
    private urlBanderas:string = "https://flagcdn.com/w320";
    //Códigos que no son paises (subdivisiones como "us-ca" u organizaciones).
    private codigosExcluidos:string[] = ["eu", "un"];

    constructor(private httpclient:HttpClient){}
    //Accede a la información de todos los paises, con la forma { name: { official }, flags: { png } }.
    listarPaises(){
        return this.httpclient.get<Record<string, string>>(this.url).pipe(
            map(codigos => Object.entries(codigos)
                .filter(([codigo]) => !codigo.includes("-") && !this.codigosExcluidos.includes(codigo))
                .map(([codigo, nombre]) => ({
                    name: { official: nombre },
                    flags: { png: `${this.urlBanderas}/${codigo}.png` }
                })))
        );
    }
}
