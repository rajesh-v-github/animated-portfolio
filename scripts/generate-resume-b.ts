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
  header: "#160D2E",
  headerMuted: "#C4B5FD",
  accent: "#7C3AED",
  accentBright: "#A855F7",
  cyan: "#0891B2",
  dark: "#241A35",
  text: "#3D3449",
  muted: "#746A82",
  line: "#E7E1F2",
  soft: "#F7F3FF",
  softCyan: "#ECFEFF",
  white: "#FFFFFF",
};

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN_X = 40;
const MARGIN_TOP = 136;
const MARGIN_BOTTOM = 38;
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
      "Java, J2EE, React, Next.js, AWS, Python, Technology Lead, Enterprise Software, Cloud Architecture",
  },
});

doc.registerFont("Regular", fontPath("400Regular"));
doc.registerFont("Medium", fontPath("500Medium"));
doc.registerFont("SemiBold", fontPath("600SemiBold"));
doc.registerFont("Bold", fontPath("700Bold"));

function ensureSpace(needed: number) {
  if (doc.y + needed > PAGE_HEIGHT - MARGIN_BOTTOM) doc.addPage();
}

function sectionHeading(index: string, title: string) {
  ensureSpace(32);
  doc.moveDown(0.12);
  const y = doc.y;

  doc
    .roundedRect(MARGIN_X, y - 1, 24, 18, 5)
    .fill(COLORS.accent);
  doc
    .font("Bold")
    .fontSize(7.4)
    .fillColor(COLORS.white)
    .text(index, MARGIN_X, y + 3.4, {
      width: 24,
      align: "center",
      lineBreak: false,
    });

  doc
    .font("SemiBold")
    .fontSize(9.2)
    .fillColor(COLORS.dark)
    .text(title.toUpperCase(), MARGIN_X + 34, y + 2.4, {
      characterSpacing: 1.15,
      lineBreak: false,
    });

  const lineY = y + 20;
  doc
    .moveTo(MARGIN_X, lineY)
    .lineTo(PAGE_WIDTH - MARGIN_X, lineY)
    .lineWidth(0.65)
    .strokeColor(COLORS.line)
    .stroke();

  doc.y = lineY + 6;
}

function paragraph(text: string, size = 8.8, color = COLORS.text, width = CONTENT_WIDTH) {
  const height = doc.font("Regular").fontSize(size).heightOfString(text, {
    width,
    lineGap: 0.9,
  });
  ensureSpace(height + 5);
  doc
    .font("Regular")
    .fontSize(size)
    .fillColor(color)
    .text(text, MARGIN_X, doc.y, { width, lineGap: 0.9 });
  return height;
}

function summaryBox() {
  const text = portfolioB.profile.summary;
  const innerWidth = CONTENT_WIDTH - 28;
  const height = doc.font("Regular").fontSize(8.55).heightOfString(text, {
    width: innerWidth,
    lineGap: 0.95,
  });
  const boxHeight = height + 16;
  ensureSpace(boxHeight + 6);
  const y = doc.y;

  doc
    .roundedRect(MARGIN_X, y, CONTENT_WIDTH, boxHeight, 8)
    .fill(COLORS.soft);
  doc
    .roundedRect(MARGIN_X, y, 4, boxHeight, 2)
    .fill(COLORS.accentBright);

  doc
    .font("Regular")
    .fontSize(8.55)
    .fillColor(COLORS.text)
    .text(text, MARGIN_X + 14, y + 8, {
      width: innerWidth,
      lineGap: 0.95,
    });

  doc.y = y + boxHeight + 5;
}

function skillColumns() {
  const columns = 2;
  const gap = 12;
  const width = (CONTENT_WIDTH - gap) / columns;

  for (let i = 0; i < portfolioB.expertise.length; i += columns) {
    const row = portfolioB.expertise.slice(i, i + columns);
    const heights = row.map((category) => {
      const labelHeight = doc.font("SemiBold").fontSize(8.2).heightOfString(category.label, {
        width: width - 20,
      });
      const listHeight = doc.font("Regular").fontSize(7.85).heightOfString(
        category.skills.join(" · "),
        { width: width - 20, lineGap: 0.8 },
      );
      return labelHeight + listHeight + 18;
    });
    const rowHeight = Math.max(...heights);
    ensureSpace(rowHeight + 6);
    const y = doc.y;

    row.forEach((category, index) => {
      const x = MARGIN_X + index * (width + gap);
      doc
        .roundedRect(x, y, width, rowHeight, 7)
        .fill(index === 0 ? COLORS.soft : COLORS.softCyan);
      doc
        .font("SemiBold")
        .fontSize(8.2)
        .fillColor(index === 0 ? COLORS.accent : COLORS.cyan)
        .text(category.label, x + 10, y + 7, {
          width: width - 20,
          lineBreak: false,
        });
      doc
        .font("Regular")
        .fontSize(7.85)
        .fillColor(COLORS.text)
        .text(category.skills.join(" · "), x + 10, doc.y + 2, {
          width: width - 20,
          lineGap: 0.8,
        });
    });

    doc.y = y + rowHeight + 5;
  }
}

function bulletRows(items: string[]) {
  const columns = 2;
  const gap = 16;
  const width = (CONTENT_WIDTH - gap) / columns;

  for (let i = 0; i < items.length; i += columns) {
    const row = items.slice(i, i + columns);
    const heights = row.map((item) =>
      doc.font("Regular").fontSize(8.0).heightOfString(item, {
        width: width - 12,
        lineGap: 0.75,
      }),
    );
    const rowHeight = Math.max(...heights);
    ensureSpace(rowHeight + 3);
    const y = doc.y;

    row.forEach((item, index) => {
      const x = MARGIN_X + index * (width + gap);
      doc.circle(x + 2.6, y + 4.4, 1.35).fill(COLORS.accentBright);
      doc
        .font("Regular")
        .fontSize(8.0)
        .fillColor(COLORS.text)
        .text(item, x + 10, y, {
          width: width - 10,
          lineGap: 0.75,
        });
    });

    doc.y = y + rowHeight + 1.5;
  }
}

function experienceItem(item: (typeof portfolioB.experience)[number], index: number) {
  ensureSpace(index === 0 ? 82 : 74);
  if (index > 0) doc.moveDown(0.18);
  const y = doc.y;
  const periodWidth = 108;
  const leftWidth = CONTENT_WIDTH - periodWidth - 12;

  doc
    .roundedRect(MARGIN_X, y + 1, 3, 13, 1.5)
    .fill(COLORS.accentBright);
  doc
    .font("SemiBold")
    .fontSize(9.0)
    .fillColor(COLORS.dark)
    .text(item.role, MARGIN_X + 10, y, { width: leftWidth, lineBreak: false });
  doc
    .font("Regular")
    .fontSize(8.25)
    .fillColor(COLORS.muted)
    .text(item.company, MARGIN_X + 10, doc.y + 1.2, {
      width: leftWidth,
      lineBreak: false,
    });

  doc
    .font("Medium")
    .fontSize(7.9)
    .fillColor(COLORS.accent)
    .text(item.period, PAGE_WIDTH - MARGIN_X - periodWidth, y + 2, {
      width: periodWidth,
      align: "right",
      lineBreak: false,
    });

  doc.y = Math.max(doc.y, y + 23) + 1;
  paragraph(item.summary, 8.1, COLORS.muted);
  doc.y += 2;
  bulletRows(item.responsibilities);
  doc.y += 2;

  const stackText = `Stack: ${item.technologies.join(" · ")}`;
  const stackHeight = doc.font("Medium").fontSize(7.35).heightOfString(stackText, {
    width: CONTENT_WIDTH,
    lineGap: 0.75,
  });
  ensureSpace(stackHeight + 8);
  doc
    .font("Medium")
    .fontSize(7.35)
    .fillColor(COLORS.cyan)
    .text(stackText, MARGIN_X, doc.y, {
      width: CONTENT_WIDTH,
      lineGap: 0.75,
    });

  doc.y += 5;
}

function projectItem(project: (typeof portfolioB.projects)[number], index: number) {
  ensureSpace(index === 0 ? 56 : 48);
  if (index > 0) doc.moveDown(0.14);
  const y = doc.y;

  doc
    .font("SemiBold")
    .fontSize(8.8)
    .fillColor(COLORS.dark)
    .text(project.name, MARGIN_X, y, { width: CONTENT_WIDTH, lineBreak: false });
  doc
    .font("Regular")
    .fontSize(7.9)
    .fillColor(COLORS.accent)
    .text(`${project.type}  ·  ${project.year}`, MARGIN_X, doc.y + 1.4, {
      width: CONTENT_WIDTH,
      lineBreak: false,
    });

  doc.y += 3;
  paragraph(project.description, 8.0, COLORS.text);
  doc.y += 1;
  bulletRows(project.highlights);
  doc.y += 3;
}

function certificationItem(
  certification: (typeof portfolioB.certifications)[number],
  index: number,
) {
  const innerWidth = CONTENT_WIDTH - 28;
  const nameHeight = doc.font("SemiBold").fontSize(8.7).heightOfString(certification.name, {
    width: innerWidth,
    lineGap: 0.8,
  });
  const details = [
    `${certification.durationHours} hours`,
    `Completed ${certification.completed}`,
    `Certificate no. ${certification.credentialId}`,
  ].join("   •   ");
  const detailsHeight = doc.font("Regular").fontSize(7.7).heightOfString(details, {
    width: innerWidth,
    lineGap: 0.8,
  });
  const boxHeight = nameHeight + detailsHeight + 31;
  ensureSpace(boxHeight + 6);
  if (index > 0) doc.moveDown(0.2);
  const y = doc.y;

  doc
    .roundedRect(MARGIN_X, y, CONTENT_WIDTH, boxHeight, 8)
    .fill(COLORS.soft);
  doc
    .roundedRect(MARGIN_X, y, 4, boxHeight, 2)
    .fill(COLORS.accentBright);

  doc
    .font("SemiBold")
    .fontSize(8.7)
    .fillColor(COLORS.dark)
    .text(certification.name, MARGIN_X + 14, y + 8, {
      width: innerWidth,
      lineGap: 0.8,
    });

  doc
    .font("Regular")
    .fontSize(7.7)
    .fillColor(COLORS.muted)
    .text(details, MARGIN_X + 14, doc.y + 2.2, {
      width: innerWidth,
      lineGap: 0.8,
    });

  doc
    .font("Medium")
    .fontSize(7.5)
    .fillColor(COLORS.cyan)
    .text(
      `${certification.issuer} · ${certification.instructor} · ${certification.credentialUrl}`,
      MARGIN_X + 14,
      doc.y + 2.2,
      {
        width: innerWidth,
        lineBreak: false,
        link: certification.credentialUrl,
      },
    );

  doc.y = y + boxHeight + 5;
}

// First-page cinematic header.
doc.rect(0, 0, PAGE_WIDTH, 118).fill(COLORS.header);
doc.rect(0, 0, 8, 118).fill(COLORS.accentBright);
doc
  .font("Bold")
  .fontSize(23)
  .fillColor(COLORS.white)
  .text(portfolioB.profile.name, MARGIN_X, 28, { width: CONTENT_WIDTH });

doc
  .font("Medium")
  .fontSize(10.1)
  .fillColor("#67E8F9")
  .text(portfolioB.profile.roleLine, MARGIN_X, 60, { width: CONTENT_WIDTH });

const contactLine = [
  portfolioB.profile.location,
  portfolioB.profile.email,
  portfolioB.profile.phone,
  `${portfolioB.profile.yearsOfExperience}+ years`,
].join("   •   ");

doc
  .font("Regular")
  .fontSize(8.15)
  .fillColor(COLORS.headerMuted)
  .text(contactLine, MARGIN_X, 82, { width: CONTENT_WIDTH });

const githubY = doc.y + 4;
doc
  .font("Medium")
  .fontSize(8)
  .fillColor("#A5F3FC")
  .text("github.com/rajesh-v-github", MARGIN_X, githubY, {
    width: CONTENT_WIDTH,
    lineBreak: false,
  });

doc.y = MARGIN_TOP;

sectionHeading("01", "Professional Summary");
summaryBox();

sectionHeading("02", "Technical Expertise");
skillColumns();

sectionHeading("03", "Professional Experience");
portfolioB.experience.forEach(experienceItem);

sectionHeading("04", "Selected Projects");
portfolioB.projects.forEach(projectItem);

sectionHeading("05", "Certifications");
portfolioB.certifications.forEach(certificationItem);


const { count } = doc.bufferedPageRange();
for (let i = 0; i < count; i += 1) {
  doc.switchToPage(i);
  const page = doc.page;
  const originalBottom = page.margins.bottom;
  page.margins.bottom = 0;

  if (i > 0) {
    doc
      .font("SemiBold")
      .fontSize(8)
      .fillColor(COLORS.accent)
      .text(`${portfolioB.profile.name}  ·  Resume`, MARGIN_X, 20, {
        width: CONTENT_WIDTH,
        lineBreak: false,
      });
    doc
      .moveTo(MARGIN_X, 34)
      .lineTo(PAGE_WIDTH - MARGIN_X, 34)
      .lineWidth(0.6)
      .strokeColor(COLORS.line)
      .stroke();
  }

  doc
    .moveTo(MARGIN_X, PAGE_HEIGHT - 29)
    .lineTo(PAGE_WIDTH - MARGIN_X, PAGE_HEIGHT - 29)
    .lineWidth(0.6)
    .strokeColor(COLORS.line)
    .stroke();

  doc
    .font("Regular")
    .fontSize(7.4)
    .fillColor(COLORS.muted)
    .text(
      `${portfolioB.profile.name}  ·  ${portfolioB.profile.roleLine}`,
      MARGIN_X,
      PAGE_HEIGHT - 22,
      { width: CONTENT_WIDTH - 70, lineBreak: false },
    );
  doc
    .font("SemiBold")
    .fontSize(7.4)
    .fillColor(COLORS.accent)
    .text(`Page ${i + 1} of ${count}`, PAGE_WIDTH - MARGIN_X - 62, PAGE_HEIGHT - 22, {
      width: 62,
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
