const fs = require('fs');

const results = JSON.parse(fs.readFileSync('./qa-dashboard/results.json'));

const summary = {
  total: results.stats.expected,
  failed: results.stats.unexpected,
  passed: results.stats.expected - results.stats.unexpected,
  duration: results.stats.duration
};

const html = `
<html>
<head>
  <title>QA Dashboard</title>
  <style>
    body { font-family: Arial; padding: 20px; }
    .box { padding: 10px; margin: 10px; border: 1px solid #ccc; }
  </style>
</head>
<body>

<h1>Tees Urology QA Dashboard</h1>

<div class="box">Total Tests: ${summary.total}</div>
<div class="box">Passed: ${summary.passed}</div>
<div class="box">Failed: ${summary.failed}</div>
<div class="box">Duration: ${summary.duration}ms</div>

</body>
</html>
`;

fs.writeFileSync('./qa-dashboard/dashboard.html', html);

console.log('Dashboard generated');