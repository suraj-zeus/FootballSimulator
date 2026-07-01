import type { ITeam } from "../interfaces/ITeam.js";
import type { DefenderOrUndefined } from "../types/DefenderOrUndefined.js";
import type { GoalKeeperOrUndefined } from "../types/GoalKeeperOrUndefined.js";
import type { MidFielderOrUndefined } from "../types/MidFielderOrUndefined.js";
import type { PlayerOrUndefined } from "../types/PlayerOrUndefined.js";
import type { StrikerOrUndefined } from "../types/StrikerOrUndefined.js";
import { Defender } from "./Defender.js";
import { Goalkeeper } from "./GoalKeeper.js";
import { MidFielder } from "./MidFielder.js";
import type { Player } from "./Player.js";
import { Striker } from "./Striker.js";



export class Team implements ITeam{
    private id: number;
    private name : string;
    private players: Player[];

    constructor(id : number, name : string) {
        this.id = id;
        this.name = name;
        this.players = [];
    }

    public addPlayer ( player : Player) : void {

        if(this.players.length >= 11) {
            console.log(`Can not add more than 11 players to team : ${this.name}`);
            return;
        }

        this.players.push(player);
    }

    public getId(): number {
        return this.id;
    }

    public getPlayer(id : number) : PlayerOrUndefined {
        // considering index of player == id - 1
        return this.players[id - 1];  
    }

    public getPlayers(): Player[] {
        return this.players;
    }

    public getTeamName() : string {
        return this.name;
    }

    public getStriker() : StrikerOrUndefined {
        const pInd : number = this.getRandomNumberInRange(9, 11);
        const str : StrikerOrUndefined = this.players[pInd] as Striker;
        return str;
    }

    // get random player except goal keeper
    public getRandomPlayer() : PlayerOrUndefined {
        const pInd : number = this.getRandomNumberInRange(2, 11);
        const player : PlayerOrUndefined = this.players[pInd];
        return player;
    }

    public getGoalKeeper() : GoalKeeperOrUndefined {
        return this.players[0] as Goalkeeper;
    }

    public getDefender() : DefenderOrUndefined {
        const pInd : number = this.getRandomNumberInRange(2, 5);
        const player : DefenderOrUndefined = this.players[pInd] as Defender;
        return player;
    }

    public getMidFielder() : MidFielderOrUndefined {
        const pInd : number = this.getRandomNumberInRange(6, 8);
        const player : MidFielderOrUndefined = this.players[pInd] as MidFielder;
        return player;
    }

    private getRandomNumberInRange(min : number, max : number) : number {
       const random = Math.floor(Math.random() * (max - min - 1)) + (min + 1);    
       return random;
    }

}