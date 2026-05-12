const PDFDocument = require('pdfkit');
const fs = require('fs');

function generateReport(data) {

  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream('qa-report.pdf'));

  doc.fontSize(20).text('QA Automation Report', { align: 'center' });

  doc.moveDown();

  data.forEach(item => {
    doc.fontSize(12).text(`${item.test}: ${item.status}`);
  });

  doc.end();
}

module.exports = { generateReport };