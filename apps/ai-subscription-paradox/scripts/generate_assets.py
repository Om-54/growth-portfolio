import os
import textwrap
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_DIR = os.path.join(BASE_DIR, "public")
PORTFOLIO_PKG_DIR = os.path.join(BASE_DIR, "portfolio-integration")
os.makedirs(PUBLIC_DIR, exist_ok=True)
os.makedirs(PORTFOLIO_PKG_DIR, exist_ok=True)

LIVE_CASE_STUDY_URL = "https://om-54.github.io/ai-subscription-paradox/"

FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_REG = "/System/Library/Fonts/Supplemental/Arial.ttf"
FONT_SERIF_ITALIC = "/System/Library/Fonts/Supplemental/Georgia Italic.ttf"
FONT_MONO = "/System/Library/Fonts/Supplemental/Andale Mono.ttf"


def hex_rgb(h: str):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


CREAM = hex_rgb("#F5F2E9")
INK = hex_rgb("#20231F")
MUTED = hex_rgb("#565A52")
FOREST = hex_rgb("#173F35")
LIME = hex_rgb("#D7ED91")
YELLOW = hex_rgb("#F5D66E")
CORAL = hex_rgb("#F1A58C")
MINT = hex_rgb("#DCECE2")
BRICK = hex_rgb("#7A2B16")


def fnt(path: str, size: int):
    return ImageFont.truetype(path, size)


def draw_og_card(out_png_path: str, width=1200, height=630):
    S = 2
    W, H = width * S, height * S
    img = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(img, "RGBA")

    d.ellipse([(750 * S, 90 * S), (1200 * S, 540 * S)], fill=MINT + (255,))
    d.ellipse([(865 * S, 195 * S), (1155 * S, 485 * S)], fill=LIME + (140,))

    d.text((72 * S, 70 * S), "INDEPENDENT GROWTH CASE STUDY  ·  INDIA", font=fnt(FONT_BOLD, 15 * S), fill=FOREST)

    d.text((72 * S, 112 * S), "The AI", font=fnt(FONT_BOLD, 62 * S), fill=INK)
    d.text((72 * S, 180 * S), "Subscription", font=fnt(FONT_BOLD, 62 * S), fill=INK)
    d.text((72 * S, 248 * S), "Paradox.", font=fnt(FONT_SERIF_ITALIC, 76 * S), fill=FOREST)
    d.rounded_rectangle([(74 * S, 336 * S), (336 * S, 345 * S)], radius=4 * S, fill=YELLOW)

    d.text((72 * S, 378 * S), "Students are using AI.", font=fnt(FONT_BOLD, 25 * S), fill=INK)
    d.text((72 * S, 412 * S), "But what would make them pay?", font=fnt(FONT_BOLD, 25 * S), fill=FOREST)
    d.text((72 * S, 456 * S), "Secondary evidence, 5 provisional personas, 3 product", font=fnt(FONT_REG, 17 * S), fill=MUTED)
    d.text((72 * S, 480 * S), "experiments, and unit-economics margin modelling.", font=fnt(FONT_REG, 17 * S), fill=MUTED)

    d.rounded_rectangle([(752 * S, 114 * S), (1128 * S, 366 * S)], radius=12 * S, fill=CREAM, outline=INK, width=2 * S)
    d.rounded_rectangle([(742 * S, 102 * S), (792 * S, 118 * S)], radius=3 * S, fill=LIME, outline=INK, width=1 * S)
    d.text((776 * S, 138 * S), "INDIA GEN-AI STUDY USE", font=fnt(FONT_BOLD, 13 * S), fill=FOREST)
    d.rounded_rectangle([(1036 * S, 130 * S), (1106 * S, 158 * S)], radius=6 * S, fill=LIME, outline=INK, width=1 * S)
    d.text((1071 * S, 136 * S), "+40pp", font=fnt(FONT_MONO, 14 * S), fill=INK, anchor="mt")

    d.line([(784 * S, 322 * S), (1096 * S, 322 * S)], fill=INK + (45,), width=2 * S)
    d.line([(816 * S, 304 * S), (1062 * S, 232 * S)], fill=FOREST, width=5 * S)
    d.ellipse([(807 * S, 295 * S), (825 * S, 313 * S)], fill=CREAM, outline=FOREST, width=3 * S)
    d.text((816 * S, 266 * S), "44%", font=fnt(FONT_BOLD, 22 * S), fill=INK, anchor="mt")
    d.text((816 * S, 330 * S), "2023", font=fnt(FONT_MONO, 13 * S), fill=MUTED, anchor="mt")

    d.ellipse([(1052 * S, 222 * S), (1072 * S, 242 * S)], fill=FOREST)
    d.text((1052 * S, 188 * S), "84%", font=fnt(FONT_BOLD, 25 * S), fill=FOREST, anchor="mt")
    d.text((1062 * S, 330 * S), "2025", font=fnt(FONT_MONO, 13 * S), fill=INK, anchor="mt")

    d.rounded_rectangle([(752 * S, 388 * S), (1128 * S, 446 * S)], radius=10 * S, fill=CORAL, outline=INK, width=2 * S)
    d.text((940 * S, 408 * S), "Paid rate: Unknown  ·  Worth paying?", font=fnt(FONT_BOLD, 16 * S), fill=INK, anchor="mt")

    d.line([(72 * S, 534 * S), (1128 * S, 534 * S)], fill=INK + (40,), width=2 * S)
    d.text((72 * S, 556 * S), "Omprakash Rahangdale", font=fnt(FONT_BOLD, 20 * S), fill=INK)
    d.text((1128 * S, 560 * S), "STANFORD AI INDEX [R1]  ·  DEC 2026", font=fnt(FONT_MONO, 14 * S), fill=BRICK, anchor="rt")

    final = img.resize((width, height), Image.Resampling.LANCZOS)
    final.save(out_png_path, format="PNG", optimize=True)


def draw_portfolio_thumbnail(out_png_path: str):
    S = 2
    W, H = 800 * S, 500 * S
    img = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(img, "RGBA")

    d.rounded_rectangle([(24 * S, 24 * S), (776 * S, 476 * S)], radius=16 * S, fill=CREAM, outline=INK, width=2 * S)
    d.ellipse([(450 * S, 65 * S), (745 * S, 360 * S)], fill=MINT)
    d.ellipse([(515 * S, 130 * S), (710 * S, 325 * S)], fill=LIME + (165,))

    d.rounded_rectangle([(54 * S, 56 * S), (326 * S, 86 * S)], radius=6 * S, fill=LIME, outline=INK, width=1 * S)
    d.text((66 * S, 64 * S), "GROWTH & MONETIZATION CASE STUDY", font=fnt(FONT_BOLD, 11 * S), fill=FOREST)

    d.text((54 * S, 110 * S), "The AI", font=fnt(FONT_BOLD, 44 * S), fill=INK)
    d.text((54 * S, 160 * S), "Subscription", font=fnt(FONT_BOLD, 44 * S), fill=INK)
    d.text((54 * S, 210 * S), "Paradox.", font=fnt(FONT_SERIF_ITALIC, 56 * S), fill=FOREST)
    d.rounded_rectangle([(56 * S, 276 * S), (255 * S, 283 * S)], radius=3 * S, fill=YELLOW)

    d.text((54 * S, 306 * S), "High student AI usage vs. unpaid retention.", font=fnt(FONT_BOLD, 16 * S), fill=INK)
    d.text((54 * S, 330 * S), "3 product bets & INR 199 margin model.", font=fnt(FONT_REG, 15 * S), fill=MUTED)

    d.rounded_rectangle([(468 * S, 88 * S), (738 * S, 294 * S)], radius=10 * S, fill=CREAM, outline=INK, width=2 * S)
    d.text((486 * S, 108 * S), "INDIA GEN-AI USE [R1]", font=fnt(FONT_BOLD, 11 * S), fill=FOREST)
    d.rounded_rectangle([(658 * S, 104 * S), (720 * S, 128 * S)], radius=5 * S, fill=LIME, outline=INK, width=1 * S)
    d.text((689 * S, 109 * S), "+40pp", font=fnt(FONT_MONO, 11 * S), fill=INK, anchor="mt")

    d.line([(496 * S, 250 * S), (710 * S, 250 * S)], fill=INK + (45,), width=2 * S)
    d.line([(520 * S, 232 * S), (688 * S, 174 * S)], fill=FOREST, width=4 * S)
    d.ellipse([(513 * S, 225 * S), (527 * S, 239 * S)], fill=CREAM, outline=FOREST, width=3 * S)
    d.text((520 * S, 200 * S), "44%", font=fnt(FONT_BOLD, 18 * S), fill=INK, anchor="mt")
    d.ellipse([(680 * S, 166 * S), (696 * S, 182 * S)], fill=FOREST)
    d.text((684 * S, 138 * S), "84%", font=fnt(FONT_BOLD, 20 * S), fill=FOREST, anchor="mt")

    d.rounded_rectangle([(468 * S, 312 * S), (738 * S, 356 * S)], radius=8 * S, fill=CORAL, outline=INK, width=2 * S)
    d.text((603 * S, 326 * S), "Worth paying?  ·  Pending n = 100", font=fnt(FONT_BOLD, 12.5 * S), fill=INK, anchor="mt")

    d.line([(54 * S, 404 * S), (746 * S, 404 * S)], fill=INK + (35,), width=2 * S)
    d.text((54 * S, 424 * S), "Omprakash Rahangdale  ·  India", font=fnt(FONT_BOLD, 14 * S), fill=INK)
    d.text((746 * S, 426 * S), "SECONDARY CONDUCTED  ·  FIELDWORK PENDING", font=fnt(FONT_MONO, 11 * S), fill=BRICK, anchor="rt")

    final = img.resize((800, 500), Image.Resampling.LANCZOS)
    final.save(out_png_path, format="PNG", optimize=True)


def pdf_escape(s: str) -> str:
    return (
        s.replace("\\", "\\\\")
        .replace("(", "\\(")
        .replace(")", "\\)")
        .replace("₹", "INR ")
        .replace("→", "->")
        .replace("≠", "!=")
        .replace("–", "-")
        .replace("—", " - ")
        .replace("’", "'")
        .replace("“", '"')
        .replace("”", '"')
        .replace("…", "...")
    )


def build_static_one_page_pdf(out_pdf_path: str):
    W, H = 595.28, 841.89
    ops = []

    def color_rgb(hex_s: str):
        r, g, b = hex_rgb(hex_s)
        return f"{r/255:.3f} {g/255:.3f} {b/255:.3f}"

    def rect(x: float, y: float, w: float, h: float, fill=None, stroke=None, lw=1.0):
        py = H - y - h
        cmd = []
        if fill:
            cmd.append(f"{color_rgb(fill)} rg")
        if stroke:
            cmd.append(f"{color_rgb(stroke)} RG {lw:.2f} w")
        op = "B" if (fill and stroke) else ("f" if fill else "S")
        cmd.append(f"{x:.2f} {py:.2f} {w:.2f} {h:.2f} re {op}")
        ops.append("\n".join(cmd))

    def hline(x1: float, y1: float, x2: float, stroke="#DAD4C4", lw=0.8):
        py = H - y1
        ops.append(f"{color_rgb(stroke)} RG {lw:.2f} w {x1:.2f} {py:.2f} m {x2:.2f} {py:.2f} l S")

    def text(x: float, y_top: float, txt: str, font="/F1", size=9.0, fill="#20231F"):
        py = H - y_top
        esc = pdf_escape(txt)
        ops.append(f"BT {color_rgb(fill)} rg {font} {size:.1f} Tf {x:.2f} {py:.2f} Td ({esc}) Tj ET")

    def wrap_block(x: float, y_start: float, title: str, body_lines, max_chars=52):
        text(x, y_start, title.upper(), "/F2", 8.2, "#173F35")
        hline(x, y_start + 5, x + 245, "#20231F", 0.6)
        y = y_start + 16
        for b_prefix, b_text in body_lines:
            clean_head = b_prefix.rstrip(": ")
            if clean_head:
                text(x, y, clean_head, "/F2", 8.1, "#173F35")
                y += 10.2
            wrapped = textwrap.wrap(b_text, width=max_chars)
            for ln in wrapped:
                text(x, y, ln, "/F1", 8.1, "#20231F")
                y += 10.6
            y += 2.2
        return y

    rect(0, 0, W, H, fill="#FFFFFF")
    rect(34, 34, W - 68, 76, fill="#F5F2E9", stroke="#173F35", lw=1.2)
    rect(34, 34, W - 68, 16, fill="#173F35")
    text(44, 45.5, "INDEPENDENT GROWTH RESEARCH  ·  ONE-PAGE EXECUTIVE BRIEF", "/F2", 7.2, "#D7ED91")
    text(44, 70, "The AI Subscription Paradox", "/F2", 18.0, "#20231F")
    text(44, 86, "Exploring AI adoption, student willingness to pay and sustainable monetization strategies", "/F3", 8.7, "#565A52")
    text(44, 100, "Author: Omprakash Rahangdale  |  India (Nagpur)  |  Status: Secondary Research Conducted · Primary Validation Pending (n = 0)", "/F1", 7.5, "#173F35")

    rect(34, 120, W - 68, 42, fill="#DCECE2", stroke="#173F35", lw=0.7)
    text(44, 134, "CORE RESEARCH QUESTION:", "/F2", 7.8, "#173F35")
    q_lines = textwrap.wrap(
        "Why might Indian college students frequently use generative AI products but hesitate to purchase paid subscriptions, and what growth experiments could earn profitable conversion?",
        width=102,
    )
    qy = 146
    for ql in q_lines:
        text(44, qy, ql, "/F1", 8.2, "#20231F")
        qy += 10.5

    col1_x = 34
    col2_x = 310

    y1 = wrap_block(
        col1_x,
        180,
        "1. Secondary Evidence & Pricing Context",
        [
            ("India GenAI Adoption [R1]: ", "Student AI use for studies rose from 44% (2023) to 84% (2025) (+40 pp; Chegg Global Student Survey via Stanford AI Index 2026). Paid conversion remains unmeasured."),
            ("India Frequency [R3, R4]: ", "~23% daily, ~43% several times/week, ~1% never across >23 institutions and >61 stakeholder interactions (FICCI & EY-Parthenon, Oct 2026)."),
            ("Separate Non-India Benchmarks [R2, R5, R6]: ", "Global DEC (n=3,839, 16 countries): 86% use / 54% wkly. Maharashtra (n=293): 40% ChatGPT share. Spain Springer (n=737, partially verified abstract): 70% try / 1% paid (not India)."),
            ("India Price Wall (Snapshot Dec 19, 2026): ", "ChatGPT Free / Go INR 399 / Plus INR 1,999; Google Gemini AI Plus INR 399 (0x12mo student promo); Claude Pro ~$20/INR 1,999+; Perplexity US$20 (US$10 Edu)."),
        ],
    )

    y1 = wrap_block(
        col1_x,
        y1 + 6,
        "2. Three Core Payment Friction Hypotheses",
        [
            ("01 Affordability: ", "Global-anchored Pro pricing (INR 1,950-2,399/mo) strains budgets; even INR 399 competes directly with discretionary living spend."),
            ("02 Free Substitutes & Perceived Value: ", "Free tiers satisfy routine queries and summaries cleanly; abstract '10x capacity' prompts fail to justify paying."),
            ("03 Exam-Cycle Timing: ", "Student academic demand spikes sharply before exams and placements, creating resistance to auto-renewing monthly mandates."),
        ],
    )

    wrap_block(
        col1_x,
        y1 + 6,
        "3. Illustrative Unit Economics (Hypothetical)",
        [
            ("Base Scenario (1,00,000 MAU): ", "Cutting monthly price INR 399 -> INR 199 while lifting conversion 2% -> 5% (2,000 -> 5,000 paid users) increases MRR from INR 7,98,000 to INR 9,95,000 (+INR 1,97,000 / +24.69%)."),
            ("Revenue vs. Margin Break-Even: ", "Requires 4.01% conversion for MRR parity, but 4.62% for contribution-margin parity once INR 45/sub inference cost and 2.5% fee are deducted (Baseline margin INR 6,88,050 vs Proposed INR 7,45,125)."),
            ("Downside Conservative Case: ", "At 3.2% conversion with higher churn (16%) and compute (INR 65), MRR falls -20.20% to INR 6,36,800. Illustrative model only - not company telemetry."),
        ],
    )

    y2 = wrap_block(
        col2_x,
        180,
        "4. Proposed Flagship Experiments (None Executed)",
        [
            ("EXP-01 AI Exam Pass (ICE 7.0 - Recommended First Test): ", "Fixed 7/14/30-day prepaid UPI pass during exam weeks with zero auto-debit. Directly tests seasonal willingness to pay."),
            ("EXP-03 AI Value Receipt (ICE 7.3): ", "Transparent study usage summary (PDFs reviewed, practice quizzes) shown immediately prior to an upgrade choice."),
            ("EXP-02 Student Flex Plan (ICE 6.0): ", "Verification-gated lower monthly tier with bounded daily limits and one-click semester break pause."),
            ("General ICE Note: ", "Subjective scores rank EXP-05 Contextual Upgrade (7.7) and EXP-03 (7.3) highest on general funnel ease; EXP-01 (7.0) is sequenced first to test student pricing mechanics specifically."),
        ],
    )

    y2 = wrap_block(
        col2_x,
        y2 + 6,
        "5. Strategic Decision & Guardrails (Conditional)",
        [
            ("Launch Sequence ('If I were leading...'): ", "Hold Core Monthly prices steady. Run n=100 Nagpur surveys + Van Westendorp pricing study first, then pilot EXP-01 Exam Pass."),
            ("Primary Metric & Stop Thresholds: ", "Evaluate incremental contribution margin per eligible exam user. Halt or revise if recurring cohort renewal drops >10% relative to held-out control, margin falls below baseline, or integrity/refund flags spike."),
        ],
    )

    wrap_block(
        col2_x,
        y2 + 6,
        "6. Limitations, Attribution & Case Study Link",
        [
            ("Verification & Pending Fieldwork: ", "Nagpur fieldwork has n = 0 imported responses; [R5] & [R8] stay Partially Verified; no customer telemetry or A/B results exist."),
            ("Human Ownership vs. AI Assistance: ", "Research question, literature/pricing review, persona framing, experiment prioritization, financial formulas, and narrative by Omprakash Rahangdale; React/TypeScript build accelerated with transparent LLM support."),
        ],
    )

    # Bottom interactive case study link bar + PDF clickable URI annotation
    footer_y = H - 56
    rect(34, footer_y, W - 68, 28, fill="#F5F2E9", stroke="#DAD4C4", lw=0.8)
    text(44, H - 39, f"Interactive Case Study:  {LIVE_CASE_STUDY_URL}", "/F2", 8.2, "#173F35")
    # PDF coordinates for Link annotation rectangle (bottom-up)
    annot_llx = 34
    annot_lly = H - footer_y - 28
    annot_urx = W - 34
    annot_ury = H - footer_y

    stream_str = "\n".join(ops)
    stream_bytes = stream_str.encode("latin-1", "replace")

    objs = []
    objs.append(b"1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n")
    objs.append(b"2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n")
    objs.append(
        f"3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 {W:.2f} {H:.2f}] /Annots [8 0 R] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >> endobj\n".encode(
            "latin-1"
        )
    )
    objs.append(b"4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n")
    objs.append(b"5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n")
    objs.append(b"6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >> endobj\n")
    objs.append(
        f"7 0 obj << /Length {len(stream_bytes)} >>\nstream\n".encode("latin-1")
        + stream_bytes
        + b"\nendstream\nendobj\n"
    )
    objs.append(
        f"8 0 obj << /Type /Annot /Subtype /Link /Rect [{annot_llx:.2f} {annot_lly:.2f} {annot_urx:.2f} {annot_ury:.2f}] /Border [0 0 0] /A << /S /URI /URI ({LIVE_CASE_STUDY_URL}) >> >> endobj\n".encode(
            "latin-1"
        )
    )

    out = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
    offsets = []
    for o in objs:
        offsets.append(len(out))
        out.extend(o)
    xref_pos = len(out)
    out.extend(f"xref\n0 {len(objs)+1}\n0000000000 65535 f \n".encode("latin-1"))
    for off in offsets:
        out.extend(f"{off:010d} 00000 n \n".encode("latin-1"))
    out.extend(
        f"trailer << /Size {len(objs)+1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode(
            "latin-1"
        )
    )

    with open(out_pdf_path, "wb") as f:
        f.write(out)


if __name__ == "__main__":
    draw_og_card(os.path.join(PUBLIC_DIR, "og-preview.png"))
    draw_portfolio_thumbnail(os.path.join(PORTFOLIO_PKG_DIR, "project-thumbnail.png"))
    build_static_one_page_pdf(os.path.join(PUBLIC_DIR, "ai-subscription-paradox-brief.pdf"))
    print("Generated og-preview.png, project-thumbnail.png, and ai-subscription-paradox-brief.pdf cleanly.")
