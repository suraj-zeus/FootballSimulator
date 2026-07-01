import type { ICommentary } from "../interfaces/ICommentary.js";




export class HindiCommentary implements ICommentary{

    constructor() {

    }

    public comment(): void {
        console.log("Starting Hindi commentary..");
    }

}