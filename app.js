const EventEmitter = require('events');
const event = new EventEmitter();

event.on('greet',(name) => {
    console.log(`Hello, ${name}!`);
});

event.on('farewell',(name) => {
    console.log(`Hello, ${name}!`);
});

const userAction = (action,name) => {
    event.emit(action,name);
}

const simulateUserActions = () => {
    userAction('greet','Akhil');
    userAction('farewell','Bob');
};

module.exports = simulateUserActions 

