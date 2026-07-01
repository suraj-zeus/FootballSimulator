import type { ILongPassable } from "../interfaces/ILongPassable.js";
import { Player } from "./Player.js";


export class MidFielder extends Player implements ILongPassable{
    constructor(id : number, name : string) {
        super(id, name);
    }

    public longPass(): void {
        console.log(`${this.name} makes a long pass...`);
    }
}