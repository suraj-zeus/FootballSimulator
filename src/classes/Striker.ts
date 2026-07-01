import type { IPlayer } from "../interfaces/IPlayer.js";
import type { IStrikable } from "../interfaces/IStrikable.js";
import { Player } from "./Player.js";



export class Striker extends Player implements IStrikable{

    constructor(id : number, name : string) {
        super(id, name);
    }
    
    shoot(): void {
        console.log(`${this.name} shoots a goal...`);
    }

}