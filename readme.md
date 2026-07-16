
# Football Match Simulator
 
The Football Match Simulator has been built with TypeScript by following OOPs and SOLID principles. It simulates realistic football matches, unique player abilities, scoreboard, and live commentary.



## Steps to run this project

- Open this project in any IDE
- Run the following command to compile typescript files :
    ```
        npm run build
    ```
- Run the following command to execute this project :
    ```
        npm run start
    ```


## Interfaces

-   ICeleberatable - Strategy interface for Celeberation
-   ICommentary - Strategy interface for Commentary
-   IDefendable - Stragy interface for Defending
-   ILongPassable - Strategy inteface for Long pass
-   IMatch - Strategy interface for Match lifecycle
-   IPassable - Strategy interface for Passing ball
-   IPlayger - Strategy interface for Player
-   IRunnable - Strategy interface for Running
-  ISavable - Strategy interface for Saving goal
-  IScoreBoard - Strategy interface for Score board
-  IStrikable - Strategy interface for Striking goal
-  ITeam - Strategy interface for a Team in a match


# Classes

- Defender - Defends goal
- EnglishCommentary - To do commentary in English language
- GoalKeeper - Saves goal
- HindiCommentary - To do commentary in Hindi language
- Match - Maintains the lifecycle of a match
- Midfielder - For long pass
- Player - Parent of all players like Striker, GoalKeeper, Defender, Midfielder etc
- ScoreBoard - Keeps score of each team
- Striker - Strikes goal
- Team - Group of 11 players playing a match


## Key Features
- Shared Actions: All players can do basic football actions like running, passing the ball, and celebrating after a win.
- Role-Specific Actions: Each player role has a unique skill. Strikers shoot, Midfielders make long passes, Defenders defends, and Goalkeepers save goals.
- Multilingual Commentary: The match prints live updates to the screen, supporting multiple languages like English and Hindi.
- Live Match Simulation: The simulator automatically starts the game, loops through the players to perform actions, and runs a n-goal simulation loop.
- Automatic Scoreboard: The system tracks goals for both teams, displays the final score line, and automatically figures out the winner or a draw.