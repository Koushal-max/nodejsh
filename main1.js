const arithmetic = require('./arithmetic');
const fs = require('fs');

const a = 10;
const b = 5;

const sum = arithmetic.add(a, b);
const difference = arithmetic.subtract(a, b);
const product = arithmetic.multiply(a, b);
const quotient = arithmetic.quotient(a, b);

console.log(`Sum: ${sum}`);
console.log(`Difference: ${difference}`);
console.log(`Product: ${product}`);
console.log(`Quotient: ${quotient}`);

const results = `
Sum: ${sum}
Difference: ${difference}
Product: ${product}
Quotient: ${quotient}
`;

fs.writeFile('results.txt', results, (error) => {
    if (error) {
        console.error('Error writing to file:', error);
    } else {
        console.log('Results written to results.txt');
        
        // Read the file after writing
        fs.readFile('results.txt', 'utf8', (error, data) => {
            if (error) {
                console.error('Error reading from file:', error);
            } else {
                console.log('Content of results.txt:');
                console.log(data);
            }
        });
    }
});