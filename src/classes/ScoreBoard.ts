import type { Team } from "./Team.js";


export class ScoreBoard {
    private score : Map<number, number> ;

    constructor() {
        this.score = new Map<number, number>();
    }

    public incrementGoalScore(team : Team) {
        const teamId  = team.getId();

        this.initializeTeamScore(teamId);
        this.score.set(teamId, this.getScore(teamId) + 1);
    }

    public displayScore(team1 : Team, team2 : Team) {
        const teamId1 : number = team1.getId();
        const teamId2 : number = team2.getId();

        console.log(`Score for team with team id : ${teamId1} is ${this.getScore(teamId1)}`);
        console.log(`Score for team with team id : ${teamId2} is ${this.getScore(teamId2)}`);
    }

    public declareWinner(team1 : Team, team2 : Team) : void {
        const teamId1 = team1.getId();
        const teamId2 = team2.getId();

        const score1 : number = this.getScore(teamId1);
        const score2 : number = this.getScore(teamId2);

        if(score1 > score2) {
            console.log(`Team : ${team1.getTeamName()} won!!!`);
        }
        else if(score1 < score2) {
            console.log(`Team : ${team2.getTeamName()} won!!!`);
        }
        else {
            console.log(`After a very tough competition! Match tied...`);
        }
    }

    private getScore(teamId : number) {
        return this.score.get(teamId) ?? 0;
    }

    private initializeTeamScore(teamId : number) {
        if(!this.score.has(teamId)) {
            this.score.set(teamId, 0);
        }
        return;
    }
}