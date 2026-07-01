import type { ICommentary } from "../interfaces/ICommentary.js";




export class HindiCommentary implements ICommentary{

    constructor() {
    }

    public comment(): void {
        console.log("Hindi commentary ki suruwat ho rahi hai....");
    }

}