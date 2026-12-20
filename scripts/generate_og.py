import os
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_DIR = os.path.join(BASE_DIR, "public")
os.makedirs(PUBLIC_DIR, exist_ok=True)

FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_REG = "/System/Library/Fonts/Supplemental/Arial.ttf"
FONT_SERIF_ITALIC = "/System/Library/Fonts/Supplemental/Georgia Italic.ttf"
FONT_SERIF = "/System/Library/Fonts/Supplemental/Georgia.ttf"
FONT_MONO = "/System/Library/Fonts/Supplemental/Andale Mono.ttf"


def hex_rgb(h: str):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


CREAM = hex_rgb("#F5F2E9")
PAPER = hex_rgb("#FAF8F2")
INK = hex_rgb("#20231F")
MUTED = hex_rgb("#565A52")
FOREST = hex_rgb("#173F35")
LIME = hex_rgb("#D7ED91")
AMBER = hex_rgb("#F5D66E")
COBALT = hex_rgb("#1D56B8")
COBALT_SOFT = hex_rgb("#E6EEF9")
MINT = hex_rgb("#DCECE2")
TERRACOTTA_DARK = hex_rgb("#9E3E26")
TERRACOTTA_SOFT = hex_rgb("#FCECE6")
RULE = hex_rgb("#DAD4C4")


def fnt(path: str, size: int):
    if os.path.exists(path):
        return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def draw_grid(d: ImageDraw.ImageDraw, W: int, H: int, S: int):
    step = 24 * S
    for x in range(0, W, step):
        col = FOREST + (24,) if (x // step) % 4 == 0 else FOREST + (12,)
        d.line([(x, 0), (x, H)], fill=col, width=1 * S)
    for y in range(0, H, step):
        col = FOREST + (24,) if (y // step) % 4 == 0 else FOREST + (12,)
        d.line([(0, y), (W, y)], fill=col, width=1 * S)


def draw_portfolio_og(out_png_path: str, width=1200, height=630):
    S = 2
    W, H = width * S, height * S
    img = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(img, "RGBA")

    draw_grid(d, W, H, S)

    # Top-right botanical accent circle
    d.ellipse([(820 * S, 40 * S), (1180 * S, 400 * S)], fill=MINT + (190,))
    d.ellipse([(890 * S, 110 * S), (1130 * S, 350 * S)], fill=LIME + (135,))

    # Eyebrow badge
    d.rounded_rectangle([(68 * S, 62 * S), (468 * S, 96 * S)], radius=6 * S, fill=FOREST)
    d.text((84 * S, 72 * S), "THE GROWTH LAB  ·  PRODUCT & USER GROWTH", font=fnt(FONT_MONO, 13 * S), fill=LIME)

    # Headline (kept safely left of x=720)
    d.text((68 * S, 130 * S), "Reverse-engineering", font=fnt(FONT_SERIF, 50 * S), fill=INK)
    d.text((68 * S, 190 * S), "how products grow—", font=fnt(FONT_SERIF, 50 * S), fill=INK)
    d.text((68 * S, 250 * S), "friction to unit margin.", font=fnt(FONT_SERIF_ITALIC, 50 * S), fill=FOREST)

    d.rounded_rectangle([(70 * S, 326 * S), (300 * S, 333 * S)], radius=3 * S, fill=AMBER)

    d.text((68 * S, 362 * S), "Omprakash Rahangdale  ·  YCCE Nagpur ('27)", font=fnt(FONT_BOLD, 20 * S), fill=INK)
    d.text((68 * S, 396 * S), "2 Growth Teardowns  ·  120+ Videos  ·  1,250+ Campus Reach", font=fnt(FONT_REG, 18 * S), fill=MUTED)

    # Right Specimen Card
    d.rounded_rectangle([(748 * S, 112 * S), (1132 * S, 458 * S)], radius=14 * S, fill=PAPER, outline=INK, width=2 * S)
    d.text((774 * S, 136 * S), "SPECIMEN 00 // COMPOUNDING LOOP", font=fnt(FONT_MONO, 13 * S), fill=FOREST)

    nodes = [
        ("01 ACQUIRE", "Intent + Campus Reach", MINT, FOREST, 178),
        ("02 ACTIVATE", "24-48h First Value", COBALT_SOFT, COBALT, 246),
        ("03 RETAIN", "Habit + Trigger Loop", TERRACOTTA_SOFT, TERRACOTTA_DARK, 314),
        ("04 COMPOUND", "Contribution Margin", LIME, FOREST, 382),
    ]
    for idx, (label, sub, bg, fg, y) in enumerate(nodes):
        d.rounded_rectangle([(774 * S, y * S), (1106 * S, (y + 52) * S)], radius=8 * S, fill=bg, outline=INK, width=int(1.5 * S))
        d.text((792 * S, (y + 10) * S), label, font=fnt(FONT_MONO, 12 * S), fill=fg)
        d.text((792 * S, (y + 28) * S), sub, font=fnt(FONT_BOLD, 14 * S), fill=INK)
        if idx < len(nodes) - 1:
            d.line([(940 * S, (y + 52) * S), (940 * S, (y + 68) * S)], fill=INK, width=2 * S)

    # Footer bar
    d.line([(68 * S, 526 * S), (1132 * S, 526 * S)], fill=RULE, width=2 * S)
    d.text((68 * S, 554 * S), "om-54.github.io/growth-portfolio", font=fnt(FONT_MONO, 16 * S), fill=FOREST)
    d.text((1132 * S, 554 * S), "VERIFIED EXECUTION  ·  SECONDARY RESEARCH  ·  PROPOSED SPECS", font=fnt(FONT_MONO, 13 * S), fill=MUTED, anchor="rt")

    final = img.resize((width, height), Image.Resampling.LANCZOS)
    final.save(out_png_path, format="PNG", optimize=True)


def draw_linkedin_og(out_png_path: str, width=1200, height=630):
    S = 2
    W, H = width * S, height * S
    img = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(img, "RGBA")

    draw_grid(d, W, H, S)

    d.ellipse([(810 * S, 70 * S), (1170 * S, 430 * S)], fill=COBALT_SOFT + (220,))
    d.rounded_rectangle([(68 * S, 62 * S), (536 * S, 96 * S)], radius=6 * S, fill=COBALT_SOFT, outline=COBALT, width=int(1.5 * S))
    d.text((84 * S, 72 * S), "CASE STUDY 02  ·  INDEPENDENT PRODUCT TEARDOWN", font=fnt(FONT_MONO, 13 * S), fill=COBALT)

    d.text((68 * S, 132 * S), "LinkedIn:", font=fnt(FONT_SERIF, 62 * S), fill=INK)
    d.text((68 * S, 202 * S), "A User Growth", font=fnt(FONT_SERIF, 62 * S), fill=INK)
    d.text((68 * S, 272 * S), "Case Study.", font=fnt(FONT_SERIF_ITALIC, 62 * S), fill=COBALT)

    d.rounded_rectangle([(70 * S, 352 * S), (325 * S, 359 * S)], radius=3 * S, fill=LIME)

    d.text((68 * S, 384 * S), "North Star: Meaningful Professional Connections & Engagement", font=fnt(FONT_BOLD, 21 * S), fill=INK)
    d.text((68 * S, 420 * S), "AARRR Funnel · 7-Step Journey · Proposed Goal-Based Onboarding A/B Spec", font=fnt(FONT_REG, 18 * S), fill=MUTED)

    # Right Experiment Specimen Box
    d.rounded_rectangle([(748 * S, 118 * S), (1132 * S, 456 * S)], radius=14 * S, fill=PAPER, outline=INK, width=2 * S)
    d.rounded_rectangle([(772 * S, 142 * S), (1108 * S, 176 * S)], radius=6 * S, fill=FOREST)
    d.text((788 * S, 152 * S), "PROPOSED EXPERIMENT · NOT EXECUTED", font=fnt(FONT_MONO, 12 * S), fill=LIME)

    d.text((774 * S, 204 * S), '"What are you here to achieve?"', font=fnt(FONT_SERIF_ITALIC, 21 * S), fill=INK)
    chips = [
        ("Find an Internship / Job", COBALT_SOFT, COBALT, 254),
        ("Build My Network", MINT, FOREST, 304),
        ("Explore an Industry", AMBER, hex_rgb("#4A3500"), 354),
    ]
    for label, bg, fg, y in chips:
        d.rounded_rectangle([(774 * S, y * S), (1106 * S, (y + 38) * S)], radius=8 * S, fill=bg, outline=INK, width=int(1.2 * S))
        d.text((792 * S, (y + 11) * S), label, font=fnt(FONT_BOLD, 14 * S), fill=fg)

    d.text((774 * S, 412 * S), "Primary Metric: 24-48h Activation Rate", font=fnt(FONT_MONO, 13 * S), fill=TERRACOTTA_DARK)

    d.line([(68 * S, 526 * S), (1132 * S, 526 * S)], fill=RULE, width=2 * S)
    d.text((68 * S, 554 * S), "Omprakash Rahangdale  ·  The Growth Lab", font=fnt(FONT_BOLD, 18 * S), fill=INK)
    d.text((1132 * S, 556 * S), "ZERO FABRICATED METRICS  ·  CONCEPTUAL SPEC", font=fnt(FONT_MONO, 13 * S), fill=COBALT, anchor="rt")

    final = img.resize((width, height), Image.Resampling.LANCZOS)
    final.save(out_png_path, format="PNG", optimize=True)


def write_portfolio_svg(out_svg_path: str):
    svg = """<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F5F2E9" />
  <circle cx="1000" cy="220" r="180" fill="#DCECE2" fill-opacity="0.75" />
  <circle cx="1010" cy="230" r="115" fill="#D7ED91" fill-opacity="0.55" />
  <rect x="68" y="62" width="400" height="34" rx="6" fill="#173F35" />
  <text x="84" y="84" font-family="ui-monospace, 'JetBrains Mono', monospace" font-size="13" font-weight="700" fill="#D7ED91">THE GROWTH LAB · PRODUCT &amp; USER GROWTH</text>
  <text x="68" y="176" font-family="Georgia, 'Instrument Serif', serif" font-size="50" fill="#20231F">Reverse-engineering</text>
  <text x="68" y="236" font-family="Georgia, 'Instrument Serif', serif" font-size="50" fill="#20231F">how products grow—</text>
  <text x="68" y="296" font-family="Georgia, 'Instrument Serif', serif" font-size="50" font-style="italic" fill="#173F35">friction to unit margin.</text>
  <rect x="70" y="336" width="250" height="7" rx="3.5" fill="#F5D66E" />
  <text x="68" y="388" font-family="system-ui, -apple-system, 'Plus Jakarta Sans', sans-serif" font-size="20" font-weight="700" fill="#20231F">Omprakash Rahangdale · B.Tech Electronics ('27), YCCE Nagpur</text>
  <text x="68" y="420" font-family="system-ui, -apple-system, 'Plus Jakarta Sans', sans-serif" font-size="18" fill="#565A52">2 Deep Growth Teardowns · 120+ Shipped Videos · 1,250+ Campus Reach</text>
  <rect x="748" y="112" width="384" height="346" rx="14" fill="#FAF8F2" stroke="#20231F" stroke-width="2" />
  <text x="774" y="148" font-family="ui-monospace, 'JetBrains Mono', monospace" font-size="12.5" font-weight="700" fill="#173F35">SPECIMEN 00 // COMPOUNDING LOOP</text>
  <rect x="774" y="178" width="332" height="52" rx="8" fill="#DCECE2" stroke="#20231F" stroke-width="1.5" />
  <text x="792" y="199" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#173F35">01 ACQUIRE</text>
  <text x="792" y="219" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#20231F">Intent + Campus Reach</text>
  <rect x="774" y="246" width="332" height="52" rx="8" fill="#E6EEF9" stroke="#20231F" stroke-width="1.5" />
  <text x="792" y="267" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#1D56B8">02 ACTIVATE</text>
  <text x="792" y="287" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#20231F">24-48h First Value</text>
  <rect x="774" y="314" width="332" height="52" rx="8" fill="#FCECE6" stroke="#20231F" stroke-width="1.5" />
  <text x="792" y="335" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#9E3E26">03 RETAIN</text>
  <text x="792" y="355" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#20231F">Habit + Trigger Loop</text>
  <rect x="774" y="382" width="332" height="52" rx="8" fill="#D7ED91" stroke="#20231F" stroke-width="1.5" />
  <text x="792" y="403" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#173F35">04 COMPOUND</text>
  <text x="792" y="423" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#20231F">Contribution Margin</text>
  <line x1="68" y1="526" x2="1132" y2="526" stroke="#DAD4C4" stroke-width="2" />
  <text x="68" y="568" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="#173F35">om-54.github.io/growth-portfolio</text>
  <text x="1132" y="568" text-anchor="end" font-family="ui-monospace, monospace" font-size="13" fill="#565A52">VERIFIED EXECUTION · SECONDARY RESEARCH · PROPOSED SPECS</text>
</svg>
"""
    with open(out_svg_path, "w", encoding="utf-8") as f:
        f.write(svg)


if __name__ == "__main__":
    draw_portfolio_og(os.path.join(PUBLIC_DIR, "og-preview.png"))
    draw_linkedin_og(os.path.join(PUBLIC_DIR, "og-linkedin.png"))
    write_portfolio_svg(os.path.join(PUBLIC_DIR, "og-preview.svg"))
    print("Generated og-preview.png, og-linkedin.png, and og-preview.svg successfully.")
