
import type { ICommentary } from "../interfaces/ICommentary.js";




export class EnglishCommentary implements ICommentary{
    constructor() {

    }

    public comment(): void {
        console.log("Starting English commentary..");
    }

}