class ExpressError extends Error {
    constructor(stausCode , message){
        super();
        this.stausCode = stausCode;
        this.mesaage = message;
    }
}

module.exports = ExpressError;