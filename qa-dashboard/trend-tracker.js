const fs = require('fs');

const results = JSON.parse(fs.readFileSync('./qa-dashboard/results.json'));

const trends = JSON.parse(fs.readFileSync('./qa-dashboard/trends.json'));

trends.push({
  date: new Date().toISOString(),
  passed: results.stats.expected - results.stats.unexpected,
  failed: results.stats.unexpected,
  duration: results.stats.duration
});

fs.writeFileSync('./qa-dashboard/trends.json', JSON.stringify(trends, null, 2));

console.log('Trend updated');