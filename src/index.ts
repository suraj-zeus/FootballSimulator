
/*

Problem Statement:
Design and implement a Football Match Simulator. The application should allow two teams to compete in a match, where each team consists of different types of players such as Strikers, Midfielders, Defenders, and Goalkeepers. Each player should perform common actions like running and passing, while also having role-specific abilities such as shooting, tackling, saving goals, or making long passes.
The match should support live commentary, maintain the score, and display match events. The design should also be flexible enough to support future enhancements, such as new player roles, different commentary languages, new shot types, and additional game modes, without requiring major changes to the existing codebase.
 
Functional Requirements
Create Players, Teams, and a Match.
Support player types: Striker, Midfielder, Defender, Goalkeeper
Common actions: Run, Pass, Celebrate
Role-specific actions: For example, striker can shoot, each should player type should have unique specific action.
Support match commentary.
Display the winner and match statistics.
The system should be easy to extend for future requirements.


*/





import { HindiCommentary } from "./classes/HindiCommentary.js";
import { Match } from "./classes/Match.js";
import { ScoreBoard } from "./classes/ScoreBoard.js";
import type { ICommentary } from "./interfaces/ICommentary.js";
import type { IMatch } from "./interfaces/IMatch.js";
import type { IScoreBoard } from "./interfaces/IScoreBoard.js";

function main() : void {
    const scoreBoard : IScoreBoard = new ScoreBoard();
    const commentary : ICommentary = new HindiCommentary();

    const match : IMatch = new Match(scoreBoard, commentary);
    match.startMatch();
}

main();




