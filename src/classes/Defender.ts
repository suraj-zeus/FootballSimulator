import type { IDefendable } from "../interfaces/IDefendable.js";
import { Player } from "./Player.js";



export class Defender extends Player implements IDefendable {

    constructor(id : number, name : string) {
        super(id, name);
    } 


    public defend(): void {
        console.log(`${this.name} has defended the goal`);
    }
}