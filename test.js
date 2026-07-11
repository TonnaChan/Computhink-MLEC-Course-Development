const fs = require('fs');
const html = fs.readFileSync('Day2.html', 'utf8');
console.log(html.includes('navigator.clipboard.writeText'));
