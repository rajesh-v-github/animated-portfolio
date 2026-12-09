/**
 * Generates public/Rajesh-Vuppula-Resume.pdf from src/data/portfolio-b.ts.
 *
 * Usage: npm run resume:generate:b
 */

import { createWriteStream, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import PDFDocument from "pdfkit";

import { portfolioB } from "../src/data/portfolio-b";

const require = createRequire(import.meta.url);
const scriptDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDir, "..");

function fontPath(weight: "400Regular" | "500Medium" | "600SemiBold" | "700Bold") {
  return require.resolve(`@expo-google-fonts/inter/${weight}/Inter_${weight}.ttf`);
}

const COLORS = {
  accent: "#0284C7",
  dark: "#0F172A",
  text: "#334155",
  muted: "#64748B",
  line: "#E2E8F0",
};

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN_X = 44;
const MARGIN_TOP = 30;
const MARGIN_BOTTOM = 34;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

const outputPath = resolve(projectRoot, "public", "Rajesh-Vuppula-Resume.pdf");
mkdirSync(dirname(outputPath), { recursive: true });

const doc = new PDFDocument({
  size: "A4",
  margins: { top: MARGIN_TOP, bottom: MARGIN_BOTTOM, left: MARGIN_X, right: MARGIN_X },
  bufferPages: true,
  info: {
    Title: `${portfolioB.profile.name} — Resume`,
    Author: portfolioB.profile.name,
    Subject: portfolioB.profile.roleLine,
    Keywords:
      "Java, J2EE, React, Next.js, AWS, Technology Lead, Enterprise Software, Cloud Architecture",
  },
});

doc.registerFont("Regular", fontPath("400Regular"));
doc.registerFont("Medium", fontPath("500Medium"));
doc.registerFont("SemiBold", fontPath("600SemiBold"));
doc.registerFont("Bold", fontPath("700Bold"));

function ensureSpace(needed: number) {
  if (doc.y + needed > PAGE_HEIGHT - MARGIN_BOTTOM) doc.addPage();
}

function sectionHeading(title: string) {
  ensureSpace(42);
  doc.moveDown(0.15);
  const y = doc.y;
  doc
    .font("SemiBold")
    .fontSize(8.3)
    .fillColor(COLORS.accent)
    .text(title.toUpperCase(), MARGIN_X, y, { characterSpacing: 1.25, lineBreak: false });

  const lineY = y + 13;
  doc
    .moveTo(MARGIN_X, lineY)
    .lineTo(PAGE_WIDTH - MARGIN_X, lineY)
    .lineWidth(0.6)
    .strokeColor(COLORS.line)
    .stroke();
  doc.y = lineY + 5;
}

function paragraph(text: string, size = 9.1, color = COLORS.text) {
  const height = doc.font("Regular").fontSize(size).heightOfString(text, {
    width: CONTENT_WIDTH,
    lineGap: 0.85,
  });
  ensureSpace(height + 4);
  doc
    .font("Regular")
    .fontSize(size)
    .fillColor(color)
    .text(text, MARGIN_X, doc.y, { width: CONTENT_WIDTH, lineGap: 0.85 });
}

function skillColumns() {
  const columns = 2;
  const gap = 16;
  const width = (CONTENT_WIDTH - gap) / columns;

  for (let i = 0; i < portfolioB.expertise.length; i += columns) {
    const row = portfolioB.expertise.slice(i, i + columns);
    const heights = row.map((category) => {
      const labelHeight = doc.font("SemiBold").fontSize(8.8).heightOfString(category.label, { width });
      const listHeight = doc.font("Regular").fontSize(8.5).heightOfString(category.skills.join(", "), {
        width,
        lineGap: 0.75,
      });
      return labelHeight + listHeight + 4;
    });
    const rowHeight = Math.max(...heights);
    ensureSpace(rowHeight + 5);
    const y = doc.y;

    row.forEach((category, index) => {
      const x = MARGIN_X + index * (width + gap);
      doc
        .font("SemiBold")
        .fontSize(8.8)
        .fillColor(COLORS.dark)
        .text(category.label, x, y, { width, lineBreak: false });
      doc
        .font("Regular")
        .fontSize(8.5)
        .fillColor(COLORS.text)
        .text(category.skills.join(", "), x, doc.y + 2, { width, lineGap: 0.75 });
    });

    doc.y = y + rowHeight + 4;
  }
}

function bulletRows(items: string[]) {
  const columns = 2;
  const gap = 16;
  const width = (CONTENT_WIDTH - gap) / columns;

  for (let i = 0; i < items.length; i += columns) {
    const row = items.slice(i, i + columns);
    const heights = row.map((item) =>
      doc.font("Regular").fontSize(8.7).heightOfString(item, {
        width: width - 11,
        lineGap: 0.8,
      }),
    );
    const rowHeight = Math.max(...heights);
    ensureSpace(rowHeight + 3);
    const y = doc.y;

    row.forEach((item, index) => {
      const x = MARGIN_X + index * (width + gap);
      doc.circle(x + 2.5, y + 4.5, 1.25).fill(COLORS.accent);
      doc
        .font("Regular")
        .fontSize(8.7)
        .fillColor(COLORS.text)
        .text(item, x + 10, y, { width: width - 10, lineGap: 0.8 });
    });

    doc.y = y + rowHeight + 2;
  }
}

// Header
doc
  .font("Bold")
  .fontSize(21)
  .fillColor(COLORS.dark)
  .text(portfolioB.profile.name, MARGIN_X, MARGIN_TOP, { width: CONTENT_WIDTH });

doc
  .font("Medium")
  .fontSize(10.2)
  .fillColor(COLORS.accent)
  .text(portfolioB.profile.roleLine, MARGIN_X, doc.y + 3, { width: CONTENT_WIDTH });

doc
  .font("Regular")
  .fontSize(8.7)
  .fillColor(COLORS.muted)
  .text(
    [
      portfolioB.profile.location,
      portfolioB.profile.email,
      portfolioB.profile.phone,
      `${portfolioB.profile.yearsOfExperience}+ years`,
    ].join("   •   "),
    MARGIN_X,
    doc.y + 5,
    { width: CONTENT_WIDTH },
  );

const headerLineY = doc.y + 6;
doc
  .moveTo(MARGIN_X, headerLineY)
  .lineTo(PAGE_WIDTH - MARGIN_X, headerLineY)
  .lineWidth(1.35)
  .strokeColor(COLORS.accent)
  .stroke();
doc.y = headerLineY + 4;

sectionHeading("Professional Summary");
paragraph(portfolioB.profile.summary);

sectionHeading("Technical Expertise");
skillColumns();

sectionHeading("Professional Experience");

portfolioB.experience.forEach((item, index) => {
  ensureSpace(58);
  if (index > 0) doc.moveDown(0.15);
  const y = doc.y;

  doc
    .font("SemiBold")
    .fontSize(9.6)
    .fillColor(COLORS.dark)
    .text(item.role, MARGIN_X, y, { continued: true })
    .font("Regular")
    .fillColor(COLORS.text)
    .text(`  —  ${item.company}`);

  doc
    .font("Regular")
    .fontSize(8.1)
    .fillColor(COLORS.muted)
    .text(item.period, MARGIN_X, y + 1, { width: CONTENT_WIDTH, align: "right", lineBreak: false });

  doc.y = Math.max(doc.y, y + 12) + 1;
  paragraph(item.summary, 8.7, COLORS.muted);
  doc.y += 2;
  bulletRows(item.responsibilities);

  doc.y += 2;
  doc
    .font("Regular")
    .fontSize(7.9)
    .fillColor(COLORS.accent)
    .text(`Stack: ${item.technologies.join(" · ")}`, MARGIN_X, doc.y, {
      width: CONTENT_WIDTH,
      lineGap: 0.75,
    });
});

sectionHeading("Selected Projects");
portfolioB.projects.forEach((project, index) => {
  ensureSpace(40);
  if (index > 0) doc.moveDown(0.12);
  const y = doc.y;
  doc
    .font("SemiBold")
    .fontSize(9.2)
    .fillColor(COLORS.dark)
    .text(project.name, MARGIN_X, y, { continued: true })
    .font("Regular")
    .fillColor(COLORS.muted)
    .text(`   ·   ${project.type}`);
  doc.y += 2;
  paragraph(project.description, 8.6, COLORS.text);
  doc.y += 1;
  bulletRows(project.highlights);
});

const { count } = doc.bufferedPageRange();
for (let i = 0; i < count; i += 1) {
  doc.switchToPage(i);
  const page = doc.page;
  const originalBottom = page.margins.bottom;
  page.margins.bottom = 0;
  doc
    .font("Regular")
    .fontSize(7.7)
    .fillColor(COLORS.muted)
    .text(`${portfolioB.profile.name}  ·  Page ${i + 1} of ${count}`, MARGIN_X, PAGE_HEIGHT - 23, {
      width: CONTENT_WIDTH,
      align: "right",
      lineBreak: false,
    });
  page.margins.bottom = originalBottom;
}

doc.end();

function writeFile(): Promise<void> {
  return new Promise((resolvePromise, reject) => {
    const stream = doc.pipe(createWriteStream(outputPath));
    stream.on("finish", () => resolvePromise());
    stream.on("error", reject);
  });
}

writeFile()
  .then(() => {
    console.log(`Resume PDF written to ${outputPath} (${count} page${count === 1 ? "" : "s"})`);
  })
  .catch((error: unknown) => {
    console.error("Failed to generate the Portfolio B resume PDF:", error);
    process.exitCode = 1;
  });
