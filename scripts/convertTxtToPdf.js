import fs from 'fs';
import path from 'path';

/**
 * Standard PDF Generator (Pure Node.js - 0 External Dependencies)
 * Generates ISO 32000-1 compliant standard PDF documents
 */

function sanitizeForPdf(text) {
  if (!text) return '';
  return text
    // Currency symbols
    .replace(/₹/g, 'Rs. ')
    // Smart quotes & typography
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[—–]/g, '-')
    .replace(/…/g, '...')
    .replace(/•/g, '*')
    // Hindi / non-Latin characters: preserve readable ASCII or bracketed representation if needed
    .replace(/श्री/g, 'IGENITE')
    .replace(/[^\x20-\x7E\t\r\n]/g, (char) => {
      const code = char.charCodeAt(0);
      if (code === 160) return ' '; // non-breaking space
      return '';
    });
}

function wrapLine(line, maxChars = 92) {
  if (line.length <= maxChars) return [line];
  
  // If line contains table delimiters like | or +, wrap by splitting or preserving
  const words = line.split(' ');
  const wrapped = [];
  let current = '';

  for (const word of words) {
    if ((current + (current ? ' ' : '') + word).length <= maxChars) {
      current += (current ? ' ' : '') + word;
    } else {
      if (current) wrapped.push(current);
      if (word.length > maxChars) {
        // Hard break very long unbroken strings
        let remaining = word;
        while (remaining.length > maxChars) {
          wrapped.push(remaining.slice(0, maxChars));
          remaining = remaining.slice(maxChars);
        }
        current = remaining;
      } else {
        current = word;
      }
    }
  }
  if (current) wrapped.push(current);
  return wrapped.length > 0 ? wrapped : [''];
}

function escapePdfString(str) {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

export function generatePdfFromTxt(txtFilePath, outputPdfPath, docTitle) {
  const rawContent = fs.readFileSync(txtFilePath, 'utf8');
  const sanitized = sanitizeForPdf(rawContent);
  const rawLines = sanitized.split(/\r?\n/);

  // Wrap all lines so nothing overflows the page margin
  const wrappedLines = [];
  for (const line of rawLines) {
    if (line.trim().length === 0) {
      wrappedLines.push('');
    } else {
      const wrapped = wrapLine(line, 96);
      wrappedLines.push(...wrapped);
    }
  }

  // A4 dimensions: 595.28 x 841.89 points
  // Margins: Left 40pt, Right 40pt, Top 45pt, Bottom 45pt
  // Usable height: 841.89 - 90 = 751.89pt
  // At 12pt line spacing, ~58 lines per page
  const linesPerPage = 56;
  const totalPages = Math.max(1, Math.ceil(wrappedLines.length / linesPerPage));

  const titleText = docTitle || path.basename(txtFilePath, '.txt');
  const creationDate = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14) + 'Z';

  // Build PDF Objects
  const objects = [];
  function addObj(content) {
    objects.push(content);
    return objects.length; // 1-based obj id
  }

  // Reserve obj 1 for Catalog, obj 2 for Pages
  objects.push(null); // obj 1 placeholder
  objects.push(null); // obj 2 placeholder

  // Obj 3: Font Helvetica
  const fontHelvetica = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  // Obj 4: Font Helvetica-Bold
  const fontBold = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  // Obj 5: Font Courier (Monospace for structured tables, code, and matrices)
  const fontCourier = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>');

  const pageObjNums = [];

  for (let p = 0; p < totalPages; p++) {
    const pageLines = wrappedLines.slice(p * linesPerPage, (p + 1) * linesPerPage);

    let stream = '';

    // 1. Top Decorative Header Stripe (Tricolor national accent)
    stream += 'q\n';
    stream += '0.976 0.451 0.086 rg 40 826 40 3 re f\n'; // Saffron
    stream += '1 1 1 rg 80 826 40 3 re f\n'; // White
    stream += '0.086 0.639 0.290 rg 120 826 40 3 re f\n'; // Green
    stream += 'Q\n';

    // 2. Header Title & Border
    stream += 'BT\n';
    stream += `/F2 8.5 Tf\n0.25 0.25 0.28 rg\n`;
    stream += `40 812 Td (${escapePdfString(titleText)}) Tj\n`;
    stream += 'ET\n';

    // Header divider line
    stream += 'q 0.82 0.84 0.88 RG 0.75 w 40 804 m 555 804 l S Q\n';

    // 3. Footer Divider & Page Number
    stream += 'q 0.82 0.84 0.88 RG 0.75 w 40 46 m 555 46 l S Q\n';

    stream += 'BT\n';
    stream += `/F1 7.8 Tf\n0.45 0.45 0.50 rg\n`;
    stream += `40 34 Td (IGENITE National Welfare, Scholarships & Bank Loans Portal) Tj\n`;
    const pageStr = `Page ${p + 1} of ${totalPages}`;
    stream += `475 34 Td (${pageStr}) Tj\n`;
    stream += 'ET\n';

    // 4. Page Body Content
    stream += 'BT\n';
    stream += `/F3 8.2 Tf\n`; // Monospace Courier for perfect alignment of matrices & ASCII tables
    stream += `12.5 TL\n`; // Line height
    stream += `0.12 0.14 0.18 rg\n`; // Dark slate text color
    stream += `40 788 Td\n`;

    for (let i = 0; i < pageLines.length; i++) {
      const line = pageLines[i];
      if (i > 0) stream += 'T*\n';
      stream += `(${escapePdfString(line)}) Tj\n`;
    }
    stream += 'ET\n';

    const streamByteLength = Buffer.byteLength(stream, 'latin1');
    const contentObj = `<< /Length ${streamByteLength} >>\nstream\n${stream}\nendstream`;
    const contentObjNum = addObj(contentObj);

    const pageObj = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Contents ${contentObjNum} 0 R /Resources << /Font << /F1 ${fontHelvetica} 0 R /F2 ${fontBold} 0 R /F3 ${fontCourier} 0 R >> >> >>`;
    const pageObjNum = addObj(pageObj);
    pageObjNums.push(pageObjNum);
  }

  // Obj 1: Catalog
  objects[0] = '<< /Type /Catalog /Pages 2 0 R >>';
  // Obj 2: Pages
  objects[1] = `<< /Type /Pages /Kids [${pageObjNums.map(n => `${n} 0 R`).join(' ')}] /Count ${totalPages} >>`;

  // Assemble PDF with exact byte offsets
  let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const offsets = [];

  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }

  const xrefOffset = Buffer.byteLength(pdf, 'latin1');
  pdf += 'xref\n';
  pdf += `0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }

  pdf += 'trailer\n';
  pdf += `<< /Size ${objects.length + 1} /Root 1 0 R /Info << /Title (${escapePdfString(titleText)}) /Creator (IGENITE PDF Converter) /CreationDate (D:${creationDate}) >> >>\n`;
  pdf += `startxref\n${xrefOffset}\n%%EOF\n`;

  fs.writeFileSync(outputPdfPath, Buffer.from(pdf, 'latin1'));
  return {
    pages: totalPages,
    lines: wrappedLines.length,
    size: fs.statSync(outputPdfPath).size
  };
}

// Convert all .txt files in 'txt file' directory
const TXT_DIR = path.resolve('txt file');
if (fs.existsSync(TXT_DIR)) {
  const files = fs.readdirSync(TXT_DIR).filter(f => f.endsWith('.txt'));
  console.log(`Found ${files.length} txt files in "${TXT_DIR}" to convert to standard PDF:`);

  for (const file of files) {
    const inputPath = path.join(TXT_DIR, file);
    const pdfFileName = file.replace(/\.txt$/i, '.pdf');
    const outputPath = path.join(TXT_DIR, pdfFileName);

    const result = generatePdfFromTxt(inputPath, outputPath);
    console.log(`✓ Converted: "${file}" -> "${pdfFileName}" (${result.pages} pages, ${(result.size / 1024).toFixed(1)} KB)`);
  }
  console.log('\nAll text files successfully converted to standard PDFs!');
} else {
  console.error(`Directory "${TXT_DIR}" does not exist.`);
}
