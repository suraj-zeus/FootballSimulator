import type { ISavable } from "../interfaces/ISavable.js";
import { Player } from "./Player.js";


export class Goalkeeper extends Player implements ISavable {

    constructor(id : number, name : string ) {
        super(id, name);
    }

    public save(): void {
        console.log(`Goalkeeper : ${this.name} has saved the goal...`);
    }

    

} 