import { ACHIEVEMENTS, EDUCATION, PORTFOLIO_PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

/**
 * Escapes characters for PDF text strings inside parentheses.
 */
function escapePdfText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

/**
 * Word-wraps a string cleanly to fit within a given character width.
 */
function wrapLine(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Builds a clean, single-page, standards-compliant PDF 1.4 resume blob
 * containing only verified facts and clearly marked placeholders.
 */
export function generateResumePdfBlob(): Blob {
  const streamOps: string[] = [];
  let y = 748;
  const leftMargin = 50;

  const pushText = (
    text: string,
    options: { font?: 'F1' | 'F2'; size?: number; indent?: number; gapAfter?: number; color?: string } = {}
  ) => {
    const font = options.font ?? 'F1';
    const size = options.size ?? 10;
    const indent = options.indent ?? 0;
    const gapAfter = options.gapAfter ?? 14;
    const color = options.color ?? '0.1 0.12 0.16';

    if (y < 48) return;
    streamOps.push(`${color} rg`);
    streamOps.push(`BT /${font} ${size} Tf ${leftMargin + indent} ${y} Td (${escapePdfText(text)}) Tj ET`);
    y -= gapAfter;
  };

  const pushRule = () => {
    if (y < 52) return;
    streamOps.push('0.82 0.84 0.88 RG 0.6 w');
    streamOps.push(`${leftMargin} ${y + 4} m 562 ${y + 4} l S`);
    y -= 10;
  };

  // Header
  pushText(PORTFOLIO_PROFILE.name.toUpperCase(), { font: 'F2', size: 18, gapAfter: 18, color: '0.06 0.08 0.12' });
  pushText(
    `${PORTFOLIO_PROFILE.degree} (${PORTFOLIO_PROFILE.currentStanding}) | ${PORTFOLIO_PROFILE.location}`,
    { font: 'F1', size: 9.5, gapAfter: 13, color: '0.28 0.32 0.38' }
  );
  pushText(
    `Email: ${PORTFOLIO_PROFILE.contact.email.value} | LinkedIn: ${PORTFOLIO_PROFILE.contact.linkedin.displayUrl} | GitHub: ${PORTFOLIO_PROFILE.contact.github.displayUrl}`,
    { font: 'F1', size: 8.5, gapAfter: 14, color: '0.35 0.38 0.45' }
  );
  pushRule();

  // Education
  pushText('EDUCATION', { font: 'F2', size: 10.5, gapAfter: 13, color: '0.22 0.2 0.55' });
  pushText(`${EDUCATION.institution} - ${EDUCATION.degree}`, { font: 'F2', size: 9.5, gapAfter: 12 });
  pushText(`${EDUCATION.status} | Graduation: ${EDUCATION.graduation}`, {
    font: 'F1',
    size: 9,
    gapAfter: 12,
    color: '0.3 0.34 0.4',
  });
  for (const line of wrapLine(`Coursework: ${EDUCATION.coursework.join(', ')}`, 92)) {
    pushText(line, { font: 'F1', size: 9, gapAfter: 12, color: '0.25 0.28 0.35' });
  }
  y -= 4;
  pushRule();

  // Technical Skills
  pushText('TECHNICAL SKILLS', { font: 'F2', size: 10.5, gapAfter: 13, color: '0.22 0.2 0.55' });
  for (const cat of SKILL_CATEGORIES) {
    const wrapped = wrapLine(`${cat.title}: ${cat.items.join(', ')}`, 92);
    for (const line of wrapped) {
      pushText(line, { font: 'F1', size: 9, gapAfter: 12 });
    }
  }
  y -= 4;
  pushRule();

  // Projects
  pushText('PROJECTS & TECHNICAL CONCEPTS', { font: 'F2', size: 10.5, gapAfter: 13, color: '0.22 0.2 0.55' });
  for (const proj of PROJECTS) {
    pushText(`${proj.title} (${proj.association})`, { font: 'F2', size: 9.5, gapAfter: 12 });
    for (const line of wrapLine(proj.description, 90)) {
      pushText(line, { font: 'F1', size: 8.8, indent: 8, gapAfter: 11, color: '0.22 0.25 0.32' });
    }
    for (const line of wrapLine(`Focus / Tech: ${proj.stack.join(', ')}`, 90)) {
      pushText(line, { font: 'F1', size: 8.5, indent: 8, gapAfter: 13, color: '0.35 0.38 0.45' });
    }
  }
  y -= 2;
  pushRule();

  // Leadership & Competitions
  pushText('LEADERSHIP & COMPETITION EXPOSURE', { font: 'F2', size: 10.5, gapAfter: 13, color: '0.22 0.2 0.55' });
  for (const item of ACHIEVEMENTS) {
    for (const line of wrapLine(`- ${item.title} (${item.context}): ${item.description}`, 92)) {
      pushText(line, { font: 'F1', size: 8.8, gapAfter: 11.5 });
    }
  }

  const contentStream = streamOps.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

/**
 * Downloads an uploaded PDF from /public/Amisha_Namdev_Resume.pdf if present,
 * otherwise falls back to generating a clean verified PDF resume on the fly.
 */
export async function triggerResumeDownload(): Promise<'static' | 'generated'> {
  try {
    const response = await fetch(PORTFOLIO_PROFILE.customResumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';
    if (response.ok && contentType.includes('pdf')) {
      const link = document.createElement('a');
      link.href = PORTFOLIO_PROFILE.customResumePath;
      link.download = 'Amisha_Namdev_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      return 'static';
    }
  } catch {
    // Fall back cleanly to generated PDF
  }

  const blob = generateResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Amisha_Namdev_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'generated';
}
