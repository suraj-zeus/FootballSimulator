import type { Player } from "../classes/Player.js";
import type { DefenderOrUndefined } from "../types/DefenderOrUndefined.js";
import type { GoalKeeperOrUndefined } from "../types/GoalKeeperOrUndefined.js";
import type { MidFielderOrUndefined } from "../types/MidFielderOrUndefined.js";
import type { PlayerOrUndefined } from "../types/PlayerOrUndefined.js";
import type { StrikerOrUndefined } from "../types/StrikerOrUndefined.js";



export interface ITeam {
    addPlayer(player : Player) : void;
    getId() : number;
    getPlayer(id : number) : PlayerOrUndefined;
    getPlayers(): Player[];
    getTeamName() : string;
    getStriker() : StrikerOrUndefined;
    getRandomPlayer() : PlayerOrUndefined;
    getGoalKeeper() : GoalKeeperOrUndefined;
    getDefender() : DefenderOrUndefined;
    getMidFielder() : MidFielderOrUndefined;
} 