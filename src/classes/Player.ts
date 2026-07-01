import type { ICeleberatable } from "../interfaces/ICeleberatable.js";
import type { IPassable } from "../interfaces/IPassable.js";
import type { IPlayer } from "../interfaces/IPlayer.js";
import type { IRunnable } from "../interfaces/IRunnable.js";


export class Player implements IPlayer {

    protected id : number;
    protected name : string;

    constructor(id: number, name : string) {
        this.id = id;
        this.name = name;
    }


    public run() : void {
        console.log(`${this.name} is running towards the ball...`);
    }

    public pass() : void {
        console.log(`Ball is being passed by ${this.name}`);
    }

    public celeberate(): void {
        console.log(`${this.name} is celeberating...`);
    }
}