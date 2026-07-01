import type { ScoreBoard } from "./ScoreBoard.js";
import { Team } from "./Team.js";
import type { ICommentary } from "../interfaces/ICommentary.js";
import { Goalkeeper } from "./GoalKeeper.js";
import { Defender } from "./Defender.js";
import { MidFielder } from "./MidFielder.js";
import { Striker } from "./Striker.js";
import { Player } from "./Player.js";
import type { PlayerOrUndefined } from "../types/PlayerOrUndefined.js";
import type { MidFielderOrUndefined } from "../types/MidFielderOrUndefined.js";
import type { StrikerOrUndefined } from "../types/StrikerOrUndefined.js";
import type { DefenderOrUndefined } from "../types/DefenderOrUndefined.js";
import type { GoalKeeperOrUndefined } from "../types/GoalKeeperOrUndefined.js";
import type { IMatch } from "../interfaces/IMatch.js";
import type { IScoreBoard } from "../interfaces/IScoreBoard.js";
import type { ITeam } from "../interfaces/ITeam.js";


export class Match implements IMatch{
    private team1: ITeam;
    private team2: ITeam;
    private scoreBoard: IScoreBoard;
    private commentary: ICommentary;

    constructor(scoreBoard: IScoreBoard, commetry: ICommentary) {
        this.team1 = new Team(1, "Mumbai Indians");
        this.team2 = new Team(2, "Delhi Daredevil");
        this.scoreBoard = scoreBoard;
        this.commentary = commetry;

        // initialize teams
        this.initializeTeams();
    }

    private initializeTeams(): void {
        // initialize team1 

        // 1 goal keeper
        this.team1.addPlayer(new Goalkeeper(1, "Onkar Kale"));

        // using 4, 3, 3 
        // 4 defenders
        this.team1.addPlayer(new Defender(2, "Joshua Menezes"));
        this.team1.addPlayer(new Defender(3, "Abhishek Revankar"));
        this.team1.addPlayer(new Defender(4, "Dhrumil Patel"));
        this.team1.addPlayer(new Defender(5, "Piyush Pawar"));

        // 3 mid fielders
        this.team1.addPlayer(new MidFielder(6, "Michael Hosamani"));
        this.team1.addPlayer(new MidFielder(7, "Divyan Jain"));
        this.team1.addPlayer(new MidFielder(8, "Aditya Rai"));

        // 3 strikers
        this.team1.addPlayer(new Striker(9, "Suraj Prajapati"));
        this.team1.addPlayer(new Striker(10, "Kshitij Poojary"));
        this.team1.addPlayer(new Striker(11, "Christiano Ronaldo"));


        // initialize team1 
        // 1 goal keeper
        this.team2.addPlayer(new Goalkeeper(1, "Rahul Gupta"));

        // using 4, 3, 3 
        // 4 defenders
        this.team2.addPlayer(new Defender(2, "Harshit Rana"));
        this.team2.addPlayer(new Defender(3, "Jeet Rathod"));
        this.team2.addPlayer(new Defender(4, "Rajveer Rai"));
        this.team2.addPlayer(new Defender(5, "Roshan Pandit"));

        // 3 mid fielders
        this.team2.addPlayer(new MidFielder(6, "Kylie Mbappe"));
        this.team2.addPlayer(new MidFielder(7, "MS Dhoni"));
        this.team2.addPlayer(new MidFielder(8, "Aditya Rai"));

        // 3 strikers
        this.team2.addPlayer(new Striker(9, "Virat Kohli"));
        this.team2.addPlayer(new Striker(10, "Aditya Poojary"));
        this.team2.addPlayer(new Striker(11, "Lionel Messi"));
    }

    public startMatch(): void {
        console.log(`Match Started between team : ${this.team1.getTeamName()} and ${this.team2.getTeamName()}`);
        this.commentary.comment();
        console.log("--------------------");
        console.log();


        // simulate match for 20 s
        for (let second = 1; second <= 20; second++) {
            const prob = Math.random();

            // team 1 is striker, team2 is defender
            if (prob < 0.5) {
                this.strikeGoal(this.team1, this.team2);
            }
            // team 2 is striker, team2 is defender
            else {
                this.strikeGoal(this.team2, this.team1);
            }
        }


        console.log("---------------------------------------");
        this.scoreBoard.displayScore(this.team1, this.team2);
        this.scoreBoard.declareWinner(this.team1, this.team2);
        console.log("---------------------------------------");
    }


    // striker strikes the goal, defender tries to defend the goal
    private strikeGoal( strikerTeam : ITeam, defenderTeam: ITeam) {

        // start with one of the player from team 1 to start kicking ball
        const p1: PlayerOrUndefined = strikerTeam.getRandomPlayer();
        console.log(`From ${strikerTeam.getTeamName()} : `);
        p1?.run();
        p1?.pass();
        console.log();

        // team 2 try to defend at this stage
        if (this.defendGoal(defenderTeam)) {
            return;
        }

        // get one of the midfielders 
        const p2: MidFielderOrUndefined = strikerTeam.getMidFielder();
        console.log(`From ${strikerTeam.getTeamName()} : `);
        p2?.run();
        p2?.longPass();
        console.log();

        // team 2 try to defend at this stage
        if (this.defendGoal(defenderTeam)) {
            return;
        }

        // get one of the strikers 
        const p3: StrikerOrUndefined = strikerTeam.getStriker();
        console.log(`From ${strikerTeam.getTeamName()} : `);
        p3?.run();
        p3?.shoot();
        console.log();
      
        // defender team try to defend at this stage
        if (this.defendGoal(defenderTeam)) {
            return;
        }

        // goal keeper from defender team tries to save goal
        if(this.saveGoal(defenderTeam)) {
            return;
        }

        // if defend is no successfull
        console.log(`From ${strikerTeam.getTeamName()} : `);
        p3?.celeberate();
        this.scoreBoard.incrementGoalScore(strikerTeam);

        console.log(`${strikerTeam.getTeamName()} scored a goal....`)
        console.log();
    }


    // defender tries to defend the goal
    // if defend is successfull, score is not incremented for the striker team
    private defendGoal(defenderTeam: ITeam): boolean {
        const probDefend: number = Math.random();

        if (probDefend > 0.5) {
            // defend this 
            console.log(`From ${defenderTeam.getTeamName()} : `);
            const defenderPlayer: DefenderOrUndefined = defenderTeam.getDefender();
            defenderPlayer?.run();
            defenderPlayer?.defend();
            console.log();
            return true;
        }

        return false;
    }

    // goal keeper saves the goal
    private saveGoal(defenderTeam : ITeam) : boolean {
         const probDefend: number = Math.random();

        if (probDefend > 0.5) {
            // defend this 
            console.log(`From ${defenderTeam.getTeamName()} : `);
            const goalKeeper: GoalKeeperOrUndefined = defenderTeam.getGoalKeeper();
            goalKeeper?.run();
            goalKeeper?.save();
            console.log();
            return true;
        }

        return false;
    }




}