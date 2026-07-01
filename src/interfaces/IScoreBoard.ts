import type { Team } from "../classes/Team.js";
import type { ITeam } from "./ITeam.js";


export interface IScoreBoard {
    incrementGoalScore(team : ITeam) : void;
    displayScore(team1 : ITeam, team2 : ITeam) : void
    declareWinner(team1 : ITeam, team2 : ITeam) : void 
}