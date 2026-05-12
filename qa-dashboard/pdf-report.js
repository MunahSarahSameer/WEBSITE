const fs = require('fs');
const PDFDocument = require('pdfkit');

const doc = new PDFDocument();

doc.pipe(fs.createWriteStream('./reports/pdf/qa-report.pdf'));

doc.fontSize(20).text('Tees Urology QA Report', { align: 'center' });

doc.moveDown();

doc.fontSize(12).text(`Generated: ${new Date().toISOString()}`);

doc.text('Automated QA Execution Summary');

doc.end();

console.log('PDF report created');