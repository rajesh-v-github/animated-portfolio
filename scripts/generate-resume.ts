/**
 * Generates public/Naveen-Kondayagunta-Resume.pdf from src/data/portfolio.ts.
 *
 * Usage: npm run resume:generate
 *
 * The PDF is committed to the repository so the "Download Resume" button
 * works out of the box. Re-run this script whenever the data file changes.
 */
import { createWriteStream, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import PDFDocument from "pdfkit";

import { education, experience, profile, projects, skillCategories } from "../src/data/portfolio";

const require = createRequire(import.meta.url);
const scriptDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDir, "..");

function fontPath(weight: "400Regular" | "500Medium" | "600SemiBold" | "700Bold"): string {
  const relative = `@expo-google-fonts/inter/${weight}/Inter_${weight}.ttf`;
  try {
    return require.resolve(relative);
  } catch {
    return resolve(projectRoot, "node_modules", relative);
  }
}

const COLORS = {
  accent: "#0284C7",
  dark: "#0F172A",
  text: "#334155",
  muted: "#64748B",
  line: "#E2E8F0",
};

const PAGE_WIDTH = 595.28; // A4
const PAGE_HEIGHT = 841.89;
const MARGIN_X = 48;
const MARGIN_TOP = 30;
const MARGIN_BOTTOM = 32;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

const outputPath = resolve(projectRoot, "public", "Naveen-Kondayagunta-Resume.pdf");
mkdirSync(dirname(outputPath), { recursive: true });

const doc = new PDFDocument({
  size: "A4",
  margins: { top: MARGIN_TOP, bottom: MARGIN_BOTTOM, left: MARGIN_X, right: MARGIN_X },
  bufferPages: true,
  info: {
    Title: `${profile.name} — Resume`,
    Author: profile.name,
    Subject: profile.roleLine,
    Keywords: "Quality Assurance, Manual Testing, Insurance, Production Validation",
  },
});

doc.registerFont("Regular", fontPath("400Regular"));
doc.registerFont("Medium", fontPath("500Medium"));
doc.registerFont("SemiBold", fontPath("600SemiBold"));
doc.registerFont("Bold", fontPath("700Bold"));

function ensureSpace(needed: number) {
  if (doc.y + needed > PAGE_HEIGHT - MARGIN_BOTTOM) {
    doc.addPage();
  }
}

function sectionHeading(title: string) {
  ensureSpace(46);
  doc.moveDown(0.2);
  const y = doc.y;
  doc
    .font("SemiBold")
    .fontSize(8.5)
    .fillColor(COLORS.accent)
    .text(title.toUpperCase(), MARGIN_X, y, { characterSpacing: 1.4, lineBreak: false });

  const lineY = y + 14;
  doc
    .moveTo(MARGIN_X, lineY)
    .lineTo(PAGE_WIDTH - MARGIN_X, lineY)
    .lineWidth(0.6)
    .strokeColor(COLORS.line)
    .stroke();

  doc.y = lineY + 5;
}

function paragraph(text: string, options: { font?: string; size?: number; color?: string } = {}) {
  const { font = "Regular", size = 9.3, color = COLORS.text } = options;
  const height = doc.font(font).fontSize(size).heightOfString(text, {
    width: CONTENT_WIDTH,
    lineGap: 0.9,
  });
  ensureSpace(height + 4);
  doc
    .font(font)
    .fontSize(size)
    .fillColor(color)
    .text(text, MARGIN_X, doc.y, { width: CONTENT_WIDTH, lineGap: 0.9 });
}

/** Category label + comma-separated skills. */
function skillBlock(category: (typeof skillCategories)[number], x: number, y: number, width: number) {
  doc
    .font("SemiBold")
    .fontSize(9.3)
    .fillColor(COLORS.dark)
    .text(category.label, x, y, { width });
  doc
    .font("Regular")
    .fontSize(9.3)
    .fillColor(COLORS.text)
    .text(category.skills.map((skill) => skill.name).join(", "), x, doc.y + 1, {
      width,
      lineGap: 0.9,
    });
}

function skillBlockHeight(category: (typeof skillCategories)[number], width: number) {
  const labelHeight = doc
    .font("SemiBold")
    .fontSize(9.3)
    .heightOfString(category.label, { width });
  const listHeight = doc
    .font("Regular")
    .fontSize(9.3)
    .heightOfString(category.skills.map((skill) => skill.name).join(", "), {
      width,
      lineGap: 0.9,
    });
  return labelHeight + 1 + listHeight;
}

/**
 * The largest category ("Testing") spans the full width; the remaining
 * categories are laid out in two columns.
 */
function skillsSection() {
  const [first, ...rest] = skillCategories;
  const gap = 18;
  const columnWidth = (CONTENT_WIDTH - gap) / 2;

  if (first) {
    const height = skillBlockHeight(first, CONTENT_WIDTH);
    ensureSpace(height + 6);
    skillBlock(first, MARGIN_X, doc.y, CONTENT_WIDTH);
    doc.y += 5;
  }

  for (let i = 0; i < rest.length; i += 2) {
    const row = rest.slice(i, i + 2);
    const rowHeight = Math.max(...row.map((category) => skillBlockHeight(category, columnWidth)));
    ensureSpace(rowHeight + 6);
    const y = doc.y;
    row.forEach((category, index) => {
      skillBlock(category, MARGIN_X + index * (columnWidth + gap), y, columnWidth);
    });
    doc.y = y + rowHeight + 5;
  }
}

/** Two-column rows of bullet items. */
function bulletRows(items: string[]) {
  const columns = 2;
  const gap = 18;
  const columnWidth = (CONTENT_WIDTH - gap * (columns - 1)) / columns;

  for (let i = 0; i < items.length; i += columns) {
    const row = items.slice(i, i + columns);
    const heights = row.map((item) =>
      doc
        .font("Regular")
        .fontSize(9.3)
        .heightOfString(item, { width: columnWidth - 12, lineGap: 0.9 }),
    );

    const rowHeight = Math.max(...heights);
    ensureSpace(rowHeight + 4);
    const y = doc.y;

    row.forEach((item, index) => {
      const x = MARGIN_X + index * (columnWidth + gap);
      doc.circle(x + 3, y + 5, 1.5).fill(COLORS.accent);
      doc
        .font("Regular")
        .fontSize(9.3)
        .fillColor(COLORS.text)
        .text(item, x + 12, y, { width: columnWidth - 12, lineGap: 0.9 });
    });

    doc.y = y + rowHeight + 2;
  }
}

// ---------------------------------------------------------------------------
// Header
// ---------------------------------------------------------------------------
doc
  .font("Bold")
  .fontSize(22)
  .fillColor(COLORS.dark)
  .text(profile.name, MARGIN_X, MARGIN_TOP, { width: CONTENT_WIDTH });

doc
  .font("Medium")
  .fontSize(10.5)
  .fillColor(COLORS.accent)
  .text(profile.roleLine, MARGIN_X, doc.y + 3, { width: CONTENT_WIDTH });

doc
  .font("Regular")
  .fontSize(9)
  .fillColor(COLORS.muted)
  .text(
    [profile.location, profile.email, profile.phone, `${profile.yearsOfExperience}+ years in QA`].join(
      "   •   ",
    ),
    MARGIN_X,
    doc.y + 5,
    { width: CONTENT_WIDTH },
  );

const headerLineY = doc.y + 6;
doc
  .moveTo(MARGIN_X, headerLineY)
  .lineTo(PAGE_WIDTH - MARGIN_X, headerLineY)
  .lineWidth(1.4)
  .strokeColor(COLORS.accent)
  .stroke();
doc.y = headerLineY + 4;

// ---------------------------------------------------------------------------
// Professional summary
// ---------------------------------------------------------------------------
sectionHeading("Professional Summary");
paragraph(profile.summary);

// ---------------------------------------------------------------------------
// Core skills
// ---------------------------------------------------------------------------
sectionHeading("Core Skills");
skillsSection();

// ---------------------------------------------------------------------------
// Professional experience
// ---------------------------------------------------------------------------
sectionHeading("Professional Experience");

experience.forEach((item, index) => {
  ensureSpace(64);
  if (index > 0) doc.moveDown(0.2);
  const y = doc.y;

  doc
    .font("SemiBold")
    .fontSize(10)
    .fillColor(COLORS.dark)
    .text(item.role, MARGIN_X, y, { continued: true })
    .font("Regular")
    .fillColor(COLORS.text)
    .text(`  —  ${item.company}`);

  doc
    .font("Regular")
    .fontSize(8.5)
    .fillColor(COLORS.muted)
    .text(item.period, MARGIN_X, y + 1, { width: CONTENT_WIDTH, align: "right", lineBreak: false });

  doc.y = Math.max(doc.y, y + 13) + 1;

  if (item.responsibilities.length > 0) {
    paragraph(item.summary, { size: 9.1, color: COLORS.muted });
    doc.y += 2;
    bulletRows(item.responsibilities);
  }
});

// ---------------------------------------------------------------------------
// Key projects
// ---------------------------------------------------------------------------
sectionHeading("Key Projects");

projects.forEach((project, index) => {
  ensureSpace(44);
  if (index > 0) doc.moveDown(0.2);
  const y = doc.y;

  doc
    .font("SemiBold")
    .fontSize(9.5)
    .fillColor(COLORS.dark)
    .text(project.name, MARGIN_X, y, { continued: true })
    .font("Regular")
    .fillColor(COLORS.muted)
    .text(`   ·   ${project.type}`);

  doc
    .font("Regular")
    .fontSize(9.1)
    .fillColor(COLORS.text)
    .text(project.responsibilities.join("  ·  "), MARGIN_X, doc.y + 1, {
      width: CONTENT_WIDTH,
      lineGap: 0.9,
    });
});

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------
sectionHeading("Education");

education.forEach((item, index) => {
  ensureSpace(22);
  if (index > 0) doc.moveDown(0.2);
  const suffix = item.institution ? `, ${item.institution}` : "";
  doc
    .font("SemiBold")
    .fontSize(9.5)
    .fillColor(COLORS.dark)
    .text(item.degree, MARGIN_X, doc.y, { continued: true })
    .font("Regular")
    .fillColor(COLORS.text)
    .text(`  —  ${item.field}${suffix}`);
});

// ---------------------------------------------------------------------------
// Page numbers
// ---------------------------------------------------------------------------
const { count } = doc.bufferedPageRange();
for (let i = 0; i < count; i += 1) {
  doc.switchToPage(i);
  const page = doc.page;
  const originalBottom = page.margins.bottom;
  // Temporarily allow writing inside the bottom margin (otherwise PDFKit
  // would add a blank page for the footer).
  page.margins.bottom = 0;
  doc
    .font("Regular")
    .fontSize(8)
    .fillColor(COLORS.muted)
    .text(`${profile.name}  ·  Page ${i + 1} of ${count}`, MARGIN_X, PAGE_HEIGHT - 24, {
      width: CONTENT_WIDTH,
      align: "right",
      lineBreak: false,
    });
  page.margins.bottom = originalBottom;
}

doc.end();

function writeFile(): Promise<void> {
  return new Promise((resolvePromise, rejectPromise) => {
    const stream = doc.pipe(createWriteStream(outputPath));
    stream.on("finish", () => resolvePromise());
    stream.on("error", rejectPromise);
  });
}

writeFile()
  .then(() => {
    console.log(`Resume PDF written to ${outputPath} (${count} page${count === 1 ? "" : "s"})`);
  })
  .catch((error: unknown) => {
    console.error("Failed to generate the resume PDF:", error);
    process.exitCode = 1;
  });
