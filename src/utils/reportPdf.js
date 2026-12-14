import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { parseIncidentDate } from './time.js';

// Legal landscape (14 x 8.5 in) matches the wide 14-column electronic logbook sheet.
const PAGE_WIDTH = 1008;
const PAGE_HEIGHT = 612;
const MARGIN_X = 28.8; // 0.4 in
const MARGIN_TOP = 28.8;
const MARGIN_BOTTOM = 30;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2; // 950.4 pt

const DOC_CODE = 'CDRRMD.HMD.F.033.REV00';

// Header logos bundled with the app (public/assets/images, served from BASE_URL).
const CGB_LOGO_URL = `${import.meta.env.BASE_URL}assets/images/CGBLogo.png`;
const CDRRMD_LOGO_URL = `${import.meta.env.BASE_URL}assets/images/newCDRRMD.png`;

// Exact 14-column logbook structure from CDRRMD.HMD.F.033.REV00.
export const LOGBOOK_COLUMNS = [
  { header: 'DATE', key: 'Date', width: 64, align: 'left' },
  { header: 'NOTIFICATION TIME', key: 'Notification Time', width: 52, align: 'left' },
  { header: 'TYPE OF CALL', key: 'Type of Incident', width: 74, align: 'left' },
  { header: 'NATURE OF CALL', key: 'Nature of Call', width: 162, align: 'left' },
  { header: 'RESPONSE UNIT', key: 'Resource Unit', width: 64, align: 'left' },
  {
    header: 'LOCATION/DESTINATION',
    key: 'Location',
    fallbackKey: 'Barangay',
    width: 92,
    align: 'left',
  },
  { header: 'DISPATCH TIME', key: 'Dispatch Time', width: 52, align: 'left' },
  { header: 'PROCEEDING TO AREA', key: 'Run Time', width: 58, align: 'left' },
  { header: 'ARRIVE AT SCENE/ DESTINATION', key: 'Scene Time', width: 66, align: 'left' },
  { header: 'PROCEEDING TO HOS/RES.', key: 'Enroute To Facility', width: 56, align: 'left' },
  { header: 'ARRIVAL AT HOS/RES.', key: 'Arrival to Facility', width: 54, align: 'left' },
  { header: 'ENDORSED', key: 'Time of Endorsement', width: 50, align: 'left' },
  { header: 'PROCEEDING TO BASE', key: 'Proceeding Back to Base', width: 56, align: 'left' },
  { header: 'ARRIVE AT BASE', key: 'Arrival to Base', width: 50.4, align: 'left' },
];

const COLORS = {
  black: rgb(0, 0, 0),
  ink: rgb(0.08, 0.1, 0.14),
  muted: rgb(0.35, 0.39, 0.45),
  headerText: rgb(0.28, 0.32, 0.38),
  borderDark: rgb(0.55, 0.58, 0.63),
  borderLight: rgb(0.82, 0.84, 0.87),
  zebraRow: rgb(0.945, 0.95, 0.96),
  tableHeaderBg: rgb(0.975, 0.978, 0.985),
  white: rgb(1, 1, 1),
};

export function sanitizePdfText(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2192/g, '->')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/\r?\n|\r/g, ' ')
    // Strip characters outside WinAnsi printable range while keeping standard Latin-1.
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatMonthDayYear(date) {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).toUpperCase();
}

export function formatReportDateRange(dateVal, rows = []) {
  const raw = String(dateVal || '').trim();

  if (raw.includes(' to ')) {
    const [startStr, endStr] = raw.split(' to ').map((s) => s.trim());
    const start = parseIncidentDate(startStr);
    const end = parseIncidentDate(endStr);
    if (start && end) {
      if (
        start.getFullYear() === end.getFullYear() &&
        start.getMonth() === end.getMonth()
      ) {
        const month = start
          .toLocaleDateString('en-US', { month: 'long' })
          .toUpperCase();
        if (start.getDate() === end.getDate()) {
          return `${month} ${start.getDate()}, ${start.getFullYear()}`;
        }
        return `${month} ${start.getDate()}-${end.getDate()}, ${start.getFullYear()}`;
      }
      if (start.getFullYear() === end.getFullYear()) {
        const startPart = start
          .toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
          .toUpperCase();
        const endPart = end
          .toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
          .toUpperCase();
        return `${startPart} - ${endPart}, ${start.getFullYear()}`;
      }
      return `${formatMonthDayYear(start)} - ${formatMonthDayYear(end)}`;
    }
    return raw.toUpperCase();
  }

  if (raw) {
    const single = parseIncidentDate(raw);
    return single ? formatMonthDayYear(single) : raw.toUpperCase();
  }

  const parsedDates = rows
    .map((row) => parseIncidentDate(row['Date']) || parseIncidentDate(row['Timestamp']))
    .filter((d) => d && !Number.isNaN(d.getTime()))
    .sort((a, b) => a.getTime() - b.getTime());

  if (parsedDates.length === 0) return 'ALL RECORDED DATES';

  const first = parsedDates[0];
  const last = parsedDates[parsedDates.length - 1];
  if (
    first.getFullYear() === last.getFullYear() &&
    first.getMonth() === last.getMonth()
  ) {
    const month = first
      .toLocaleDateString('en-US', { month: 'long' })
      .toUpperCase();
    if (first.getDate() === last.getDate()) {
      return `${month} ${first.getDate()}, ${first.getFullYear()}`;
    }
    return `${month} ${first.getDate()}-${last.getDate()}, ${first.getFullYear()}`;
  }
  return `${formatMonthDayYear(first)} - ${formatMonthDayYear(last)}`;
}

function wrapTextLines(text, font, fontSize, maxWidth) {
  const clean = sanitizePdfText(text);
  if (!clean) return [''];

  const words = clean.split(' ');
  const lines = [];
  let current = '';

  const splitLongWord = (word) => {
    const parts = [];
    let chunk = '';
    for (const ch of word) {
      const next = chunk + ch;
      if (font.widthOfTextAtSize(next, fontSize) > maxWidth && chunk) {
        parts.push(chunk);
        chunk = ch;
      } else {
        chunk = next;
      }
    }
    if (chunk) parts.push(chunk);
    return parts;
  };

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
      current = '';
    }

    if (font.widthOfTextAtSize(word, fontSize) <= maxWidth) {
      current = word;
    } else {
      const broken = splitLongWord(word);
      lines.push(...broken.slice(0, -1));
      current = broken[broken.length - 1] || '';
    }
  }

  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

async function fetchImageBytes(url) {
  if (!url || typeof fetch === 'undefined') return null;
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    return new Uint8Array(await response.arrayBuffer());
  } catch {
    return null;
  }
}

async function embedHeaderLogo(pdfDoc, url) {
  const bytes = await fetchImageBytes(url);
  if (!bytes) return null;
  return pdfDoc
    .embedPng(bytes)
    .catch(() => pdfDoc.embedJpg(bytes).catch(() => null));
}

function drawCenteredText(page, text, y, font, fontSize, color = COLORS.black) {
  const clean = sanitizePdfText(text);
  const textWidth = font.widthOfTextAtSize(clean, fontSize);
  page.drawText(clean, {
    x: (PAGE_WIDTH - textWidth) / 2,
    y,
    size: fontSize,
    font,
    color,
  });
}

function drawFullDocumentHeader(page, fonts, images) {
  const centerX = PAGE_WIDTH / 2;
  const topY = PAGE_HEIGHT - MARGIN_TOP;

  // Center text lines matching the official logbook header.
  drawCenteredText(page, 'Republic of the Philippines', topY - 12, fonts.regular, 8.5, COLORS.ink);
  drawCenteredText(page, 'CITY GOVERNMENT OF BUTUAN', topY - 23, fonts.bold, 9.5, COLORS.black);
  drawCenteredText(
    page,
    'City Disaster Risk Reduction and Management Department',
    topY - 34,
    fonts.regular,
    8.5,
    COLORS.ink
  );
  drawCenteredText(
    page,
    'City Hall Bldg., J.P. Rosales Ave., Doongan, Butuan City',
    topY - 45,
    fonts.regular,
    8.5,
    COLORS.ink
  );
  drawCenteredText(
    page,
    'OPERATIONS CENTER ELECTRONIC LOGBOOK',
    topY - 63,
    fonts.bold,
    14.5,
    COLORS.black
  );

  // Left logo: City Government of Butuan (CGBLogo); right logo: CDRRMD (newCDRRMD).
  // Both fit the same 58pt box via scaleToFit (aspect ratio preserved, never
  // stretched or cropped) and share a common centerline for horizontal alignment.
  const logoMaxSize = 58;
  const logoCenterY = topY - 33;
  if (images.cgb) {
    const dims = images.cgb.scaleToFit(logoMaxSize, logoMaxSize);
    page.drawImage(images.cgb, {
      x: centerX - 216,
      y: logoCenterY - dims.height / 2,
      width: dims.width,
      height: dims.height,
    });
  }

  if (images.cdrrmd) {
    const dims = images.cdrrmd.scaleToFit(logoMaxSize, logoMaxSize);
    page.drawImage(images.cdrrmd, {
      x: centerX + 162,
      y: logoCenterY - dims.height / 2,
      width: dims.width,
      height: dims.height,
    });
  }

  return topY - 82;
}

function drawContinuationHeader(page, fonts, dateLabel, shiftLabel) {
  const topY = PAGE_HEIGHT - MARGIN_TOP;
  page.drawText('OPERATIONS CENTER ELECTRONIC LOGBOOK', {
    x: MARGIN_X,
    y: topY - 12,
    size: 10.5,
    font: fonts.bold,
    color: COLORS.black,
  });
  const sub = sanitizePdfText(`DATE: ${dateLabel} (${shiftLabel})`);
  const subWidth = fonts.bold.widthOfTextAtSize(sub, 8);
  page.drawText(sub, {
    x: PAGE_WIDTH - MARGIN_X - subWidth,
    y: topY - 12,
    size: 8,
    font: fonts.bold,
    color: COLORS.muted,
  });
  page.drawLine({
    start: { x: MARGIN_X, y: topY - 18 },
    end: { x: PAGE_WIDTH - MARGIN_X, y: topY - 18 },
    thickness: 0.6,
    color: COLORS.borderDark,
  });
  return topY - 28;
}

function drawShiftBlock(page, fonts, y, { dateLabel, shiftLabel, assumedText }) {
  const labelFontSize = 8.5;
  const valueX = MARGIN_X + 52;

  page.drawText('DATE:', {
    x: MARGIN_X,
    y,
    size: labelFontSize,
    font: fonts.bold,
    color: COLORS.black,
  });
  page.drawText(sanitizePdfText(`${dateLabel} (${shiftLabel})`), {
    x: valueX,
    y,
    size: labelFontSize,
    font: fonts.bold,
    color: COLORS.black,
  });

  const timeY = y - 12;
  page.drawText('TIME :', {
    x: MARGIN_X,
    y: timeY,
    size: labelFontSize,
    font: fonts.bold,
    color: COLORS.black,
  });
  page.drawText(sanitizePdfText(assumedText), {
    x: valueX,
    y: timeY,
    size: labelFontSize,
    font: fonts.bold,
    color: COLORS.black,
  });

  return timeY - 10;
}

function drawTableHeader(page, fonts, topY) {
  const fontSize = 5.6;
  const lineHeight = 7;
  const paddingY = 4;
  const paddingX = 3;

  const wrappedHeaders = LOGBOOK_COLUMNS.map((col) =>
    wrapTextLines(col.header, fonts.bold, fontSize, col.width - paddingX * 2)
  );
  const maxLines = Math.max(1, ...wrappedHeaders.map((lines) => lines.length));
  const rowHeight = maxLines * lineHeight + paddingY * 2;
  const bottomY = topY - rowHeight;

  page.drawRectangle({
    x: MARGIN_X,
    y: bottomY,
    width: CONTENT_WIDTH,
    height: rowHeight,
    color: COLORS.tableHeaderBg,
    borderColor: COLORS.borderDark,
    borderWidth: 0.6,
  });

  let cursorX = MARGIN_X;
  LOGBOOK_COLUMNS.forEach((col, index) => {
    const lines = wrappedHeaders[index];
    const totalTextHeight = lines.length * lineHeight;
    let textY = bottomY + (rowHeight + totalTextHeight) / 2 - lineHeight + 1.2;

    lines.forEach((line) => {
      const textWidth = fonts.bold.widthOfTextAtSize(line, fontSize);
      const x = cursorX + Math.max(paddingX, (col.width - textWidth) / 2);
      page.drawText(line, {
        x,
        y: textY,
        size: fontSize,
        font: fonts.bold,
        color: COLORS.headerText,
      });
      textY -= lineHeight;
    });

    if (index > 0) {
      page.drawLine({
        start: { x: cursorX, y: bottomY },
        end: { x: cursorX, y: topY },
        thickness: 0.35,
        color: COLORS.borderLight,
      });
    }
    cursorX += col.width;
  });

  return bottomY;
}

function measureRowLayout(row, font) {
  const fontSize = 6.2;
  const lineHeight = 7.8;
  const paddingY = 3.5;
  const paddingX = 3.5;

  const cellLines = LOGBOOK_COLUMNS.map((col) => {
    const primaryVal = sanitizePdfText(row[col.key]);
    const val = primaryVal || (col.fallbackKey ? sanitizePdfText(row[col.fallbackKey]) : '');
    return wrapTextLines(val, font, fontSize, col.width - paddingX * 2);
  });

  const maxLines = Math.max(1, ...cellLines.map((lines) => lines.length));
  const rowHeight = maxLines * lineHeight + paddingY * 2;

  return { cellLines, rowHeight, fontSize, lineHeight, paddingY, paddingX };
}

function drawTableRow(page, fonts, topY, rowLayout, isEven) {
  const { cellLines, rowHeight, fontSize, lineHeight, paddingY, paddingX } = rowLayout;
  const bottomY = topY - rowHeight;

  page.drawRectangle({
    x: MARGIN_X,
    y: bottomY,
    width: CONTENT_WIDTH,
    height: rowHeight,
    color: isEven ? COLORS.zebraRow : COLORS.white,
  });

  // Subtle horizontal divider & left/right table borders
  page.drawLine({
    start: { x: MARGIN_X, y: bottomY },
    end: { x: MARGIN_X + CONTENT_WIDTH, y: bottomY },
    thickness: 0.35,
    color: COLORS.borderLight,
  });
  page.drawLine({
    start: { x: MARGIN_X, y: bottomY },
    end: { x: MARGIN_X, y: topY },
    thickness: 0.6,
    color: COLORS.borderDark,
  });
  page.drawLine({
    start: { x: MARGIN_X + CONTENT_WIDTH, y: bottomY },
    end: { x: MARGIN_X + CONTENT_WIDTH, y: topY },
    thickness: 0.6,
    color: COLORS.borderDark,
  });

  let cursorX = MARGIN_X;
  LOGBOOK_COLUMNS.forEach((col, index) => {
    const lines = cellLines[index];
    let textY = topY - paddingY - fontSize + 0.5;
    lines.forEach((line) => {
      if (line) {
        page.drawText(line, {
          x: cursorX + paddingX,
          y: textY,
          size: fontSize,
          font: fonts.regular,
          color: COLORS.ink,
        });
      }
      textY -= lineHeight;
    });
    cursorX += col.width;
  });

  return bottomY;
}

function closeTableBox(page, bottomY) {
  page.drawLine({
    start: { x: MARGIN_X, y: bottomY },
    end: { x: MARGIN_X + CONTENT_WIDTH, y: bottomY },
    thickness: 0.6,
    color: COLORS.borderDark,
  });
}

function measureSignatoriesHeight(incoming, outgoing) {
  const validIncoming = incoming.filter((p) => sanitizePdfText(p.name));
  const validOutgoing = outgoing.filter((p) => sanitizePdfText(p.name));
  const inRows = Math.max(1, Math.ceil(validIncoming.length / 3));
  const outRows = Math.max(1, Math.ceil(validOutgoing.length / 3));
  const maxPersonRows = Math.max(inRows, outRows);

  // Turn-over banner + spacing + section labels + 3-col personnel rows
  return 16 + 22 + 18 + maxPersonRows * 36 + 10;
}

function drawSignatoriesSection(page, fonts, startY, { turnoverText, incoming, outgoing }) {
  let y = startY - 16;

  // Turn-over statement line (matches Page 1 screenshot)
  const turnoverLines = wrapTextLines(turnoverText, fonts.bold, 7.8, CONTENT_WIDTH);
  turnoverLines.forEach((line) => {
    page.drawText(line, {
      x: MARGIN_X,
      y,
      size: 7.8,
      font: fonts.bold,
      color: COLORS.black,
    });
    y -= 11;
  });

  y -= 14;

  const leftOriginX = MARGIN_X;
  const groupWidth = CONTENT_WIDTH * 0.475;
  const rightOriginX = MARGIN_X + CONTENT_WIDTH * 0.515;

  const drawPersonnelGroup = (title, people, originX, sectionWidth) => {
    page.drawText(title, {
      x: originX,
      y,
      size: 7.2,
      font: fonts.bold,
      color: COLORS.black,
    });

    const list = people.filter((p) => sanitizePdfText(p.name));
    const cols = 3;
    const colGap = 10;
    const colWidth = (sectionWidth - colGap * (cols - 1)) / cols;
    const rowStride = 36;
    const gridStartY = y - 24;

    list.forEach((person, idx) => {
      const colIdx = idx % cols;
      const rowIdx = Math.floor(idx / cols);
      const cellX = originX + colIdx * (colWidth + colGap);
      const cellY = gridStartY - rowIdx * rowStride;

      const nameText = sanitizePdfText(person.name).toUpperCase();
      const roleText = sanitizePdfText(person.role).toUpperCase();

      const nameFontSize = 6.8;
      const nameLines = wrapTextLines(nameText, fonts.bold, nameFontSize, colWidth);
      let lineY = cellY;
      nameLines.forEach((line) => {
        page.drawText(line, {
          x: cellX,
          y: lineY,
          size: nameFontSize,
          font: fonts.bold,
          color: COLORS.black,
        });
        const w = fonts.bold.widthOfTextAtSize(line, nameFontSize);
        page.drawLine({
          start: { x: cellX, y: lineY - 1.4 },
          end: { x: cellX + w, y: lineY - 1.4 },
          thickness: 0.65,
          color: COLORS.black,
        });
        lineY -= 8.5;
      });

      if (roleText) {
        const roleLines = wrapTextLines(roleText, fonts.bold, 6.4, colWidth);
        roleLines.forEach((line) => {
          page.drawText(line, {
            x: cellX,
            y: lineY - 0.5,
            size: 6.4,
            font: fonts.bold,
            color: COLORS.ink,
          });
          lineY -= 8;
        });
      }
    });
  };

  drawPersonnelGroup('INCOMING PERSONNEL', incoming, leftOriginX, groupWidth);
  drawPersonnelGroup('OUTGOING PERSONNEL', outgoing, rightOriginX, groupWidth);
}

function drawPageFooters(pages, fonts) {
  const total = pages.length;
  pages.forEach((page, idx) => {
    const footerY = 14;
    const pageLabel = `Page ${idx + 1} of ${total}`;
    page.drawText(pageLabel, {
      x: MARGIN_X,
      y: footerY,
      size: 6.8,
      font: fonts.regular,
      color: COLORS.muted,
    });

    const codeWidth = fonts.regular.widthOfTextAtSize(DOC_CODE, 6.8);
    page.drawText(DOC_CODE, {
      x: PAGE_WIDTH - MARGIN_X - codeWidth,
      y: footerY,
      size: 6.8,
      font: fonts.regular,
      color: COLORS.muted,
    });
  });
}

export async function generateLogbookPdfBytes({
  rows,
  dateLabel,
  shiftLabel,
  assumedText,
  turnoverText,
  incoming,
  outgoing,
}) {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle('OPERATIONS CENTER ELECTRONIC LOGBOOK');
  pdfDoc.setSubject('CDRRMD Operations Center Electronic Logbook');
  pdfDoc.setCreator('AIMS CDRRMD Dashboard');

  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fonts = { regular, bold };

  const [cgbLogo, cdrrmdLogo] = await Promise.all([
    embedHeaderLogo(pdfDoc, CGB_LOGO_URL),
    embedHeaderLogo(pdfDoc, CDRRMD_LOGO_URL),
  ]);

  const images = {
    cgb: cgbLogo,
    cdrrmd: cdrrmdLogo,
  };

  const pages = [];
  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  pages.push(page);

  let cursorY = drawFullDocumentHeader(page, fonts, images);
  cursorY = drawShiftBlock(page, fonts, cursorY, {
    dateLabel,
    shiftLabel,
    assumedText,
  });
  cursorY = drawTableHeader(page, fonts, cursorY);

  const safeRows = Array.isArray(rows) ? rows : [];
  if (safeRows.length === 0) {
    const emptyBottom = cursorY - 22;
    page.drawRectangle({
      x: MARGIN_X,
      y: emptyBottom,
      width: CONTENT_WIDTH,
      height: 22,
      color: COLORS.white,
      borderColor: COLORS.borderDark,
      borderWidth: 0.6,
    });
    drawCenteredText(page, 'No incident records found for the selected criteria.', emptyBottom + 8, regular, 7.5, COLORS.muted);
    cursorY = emptyBottom;
  } else {
    safeRows.forEach((row, index) => {
      const rowLayout = measureRowLayout(row, regular);
      if (cursorY - rowLayout.rowHeight < MARGIN_BOTTOM) {
        closeTableBox(page, cursorY);
        page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
        pages.push(page);
        cursorY = drawContinuationHeader(page, fonts, dateLabel, shiftLabel);
        cursorY = drawTableHeader(page, fonts, cursorY);
      }
      cursorY = drawTableRow(page, fonts, cursorY, rowLayout, index % 2 === 0);
    });
    closeTableBox(page, cursorY);
  }

  const signatoriesHeight = measureSignatoriesHeight(incoming, outgoing);
  if (cursorY - signatoriesHeight < MARGIN_BOTTOM) {
    page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    pages.push(page);
    cursorY = drawContinuationHeader(page, fonts, dateLabel, shiftLabel);
  }

  drawSignatoriesSection(page, fonts, cursorY, {
    turnoverText,
    incoming,
    outgoing,
  });

  drawPageFooters(pages, fonts);

  return pdfDoc.save();
}

export function downloadPdfBytes(bytes, filename) {
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
