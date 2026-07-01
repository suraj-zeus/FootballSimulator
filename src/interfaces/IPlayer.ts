import { HindiCommentary } from "../classes/HindiCommentary.js";
import type { ICeleberatable } from "./ICeleberatable.js";
import type { IPassable } from "./IPassable.js";
import type { IRunnable } from "./IRunnable.js";


export interface IPlayer extends IRunnable, IPassable, ICeleberatable {
    
}


