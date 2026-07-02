const cds = require('@sap/cds');

// module.exports = cds.service.impl(async function () {
//     // action "hello" -> returns a greeting string
//     this.on('hello', req => {
//         const name = (req.data && req.data.name) || 'world'
//         return `Hello, ${name}!`
//     })

//     // simple READ handler for an entity "Greetings" if present in your .cds
//     this.on('READ', 'Greetings', () => [cd
//         { ID: 1, text: 'Hello, world!' }
//     ])
// })

class HelloService extends cds.ApplicationService { 
    greet(name) {
        return `Hello, ${name}!`;
    }
}

module.exports = HelloService;