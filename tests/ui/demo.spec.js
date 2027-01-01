const {test}   = require("@playwright/test")

test('sample' , async() =>{
    console.log(process.env.TEST_ENV)

})