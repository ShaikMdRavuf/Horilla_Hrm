const { BasePage } = require("../core/BasePage");


class LoginPage extends BasePage{

    constructor(page){
        super(page)
    }

    performLogin(userName , password){
        
    }
}

module.exports = {LoginPage};