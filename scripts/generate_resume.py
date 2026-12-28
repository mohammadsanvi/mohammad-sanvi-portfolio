"""Generate public/resume.pdf from the portfolio's supplied information.

Usage:
    pip install reportlab
    python scripts/generate_resume.py

Only facts that already appear on the portfolio are used — no invented
education, work history or metrics.
"""

from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, Color
from reportlab.pdfbase.pdfmetrics import stringWidth

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "resume.pdf"

W, H = 595.2756, 841.8898  # A4
M = 42
LEFT_W = 302
RIGHT_X = W - M - 183
RIGHT_W = 183

INK = HexColor("#12172F")
INK_SOFT = HexColor("#454D6C")
INK_FAINT = HexColor("#6E7590")
PAPER = HexColor("#FBF8F1")
SURFACE = HexColor("#F2EDE2")
LINE = HexColor("#DCD5C6")
PRIMARY = HexColor("#2946E8")
PRIMARY_SOFT = HexColor("#E6EAFF")
CORAL = HexColor("#D94A3D")
CORAL_SOFT = HexColor("#FFE6E0")
SUN = HexColor("#FFC83D")
SUN_SOFT = HexColor("#FFF0C7")
MINT = HexColor("#2C9B74")
MINT_SOFT = HexColor("#DFF5EB")
CREAM = HexColor("#FBF7EE")
DARK = HexColor("#0E1430")

FONT = "Helvetica"
FONT_B = "Helvetica-Bold"
FONT_O = "Helvetica-Oblique"


def y(top):
    return H - top


def wrap(text, font, size, max_width):
    words = text.split()
    lines, current = [], ""
    for word in words:
        candidate = word if not current else f"{current} {word}"
        if stringWidth(candidate, font, size) <= max_width:
            current = candidate
        elif current:
            lines.append(current)
            current = word
        else:
            # Break an overlong single token by characters.
            chunk = ""
            for ch in word:
                if stringWidth(chunk + ch, font, size) <= max_width:
                    chunk += ch
                else:
                    lines.append(chunk)
                    chunk = ch
            current = chunk
    if current:
        lines.append(current)
    return lines


def draw_wrapped(c, text, x, top, max_width, font=FONT, size=9.1, leading=12.5,
                 color=INK_SOFT, max_lines=None):
    lines = wrap(text, font, size, max_width)
    if max_lines:
        lines = lines[:max_lines]
    c.setFillColor(color)
    c.setFont(font, size)
    for i, line in enumerate(lines):
        c.drawString(x, y(top + i * leading), line)
    return top + len(lines) * leading


def section_title(c, text, x, top, width, color=PRIMARY, rule=True):
    """Draw an uppercase section heading with its baseline at `top`.

    Returns the baseline position where the next line of body copy should start.
    """
    c.setFillColor(color)
    c.setFont(FONT_B, 8.1)
    c.drawString(x, y(top), text.upper(), charSpace=1.3)
    if rule:
        c.setStrokeColor(LINE)
        c.setLineWidth(0.7)
        c.line(x, y(top + 7), x + width, y(top + 7))
    return top + 24


def chip(c, x, top, label, fill, text_color, size=7.5, height=15.5, pad=5.5):
    w = stringWidth(label, FONT_B, size) + pad * 2
    r = height / 2
    c.setFillColor(fill)
    c.roundRect(x, y(top + height), w, height, r, stroke=0, fill=1)
    c.setFillColor(text_color)
    c.setFont(FONT_B, size)
    c.drawString(x + pad, y(top + height - 10.7), label)
    return w


def chips(c, x, top, max_width, labels, fill, text_color, size=7.5,
          height=15.5, gap_x=4.5, gap_y=4.5, pad=5.5):
    cx, cy = x, top
    for label in labels:
        w = stringWidth(label, FONT_B, size) + pad * 2
        if cx + w > x + max_width + 0.5 and cx > x:
            cx = x
            cy += height + gap_y
        chip(c, cx, cy, label, fill, text_color, size=size, height=height, pad=pad)
        cx += w + gap_x
    return cy + height


def star(c, cx, cy, r, color, rotation=0, waist=0.42):
    import math

    c.saveState()
    c.translate(cx, cy)
    c.rotate(rotation)
    c.setFillColor(color)
    p = c.beginPath()
    points = 8
    for i in range(points):
        angle = math.radians(i * 360 / points)
        radius = r if i % 2 == 0 else r * waist
        px, py = radius * math.cos(angle), radius * math.sin(angle)
        if i == 0:
            p.moveTo(px, py)
        else:
            p.lineTo(px, py)
    p.close()
    c.drawPath(p, stroke=0, fill=1)
    c.restoreState()


def build():
    c = canvas.Canvas(str(OUT), pagesize=(W, H))
    c.setTitle("Mohammad Sanvi — Resume")
    c.setAuthor("Mohammad Sanvi")
    c.setSubject("Junior MERN stack developer, focused on the frontend")
    c.setCreator("sanvi-portfolio resume generator")

    # Page background
    c.setFillColor(PAPER)
    c.rect(0, 0, W, H, stroke=0, fill=1)

    # ------------------------------------------------------------------ Header
    header_h = 138
    c.setFillColor(DARK)
    c.rect(0, H - header_h, W, header_h, stroke=0, fill=1)

    # Soft accents in header
    c.setFillColor(Color(0.16, 0.27, 0.91, alpha=0.25))
    c.circle(W - 68, H - 66, 84, stroke=0, fill=1)
    c.setFillColor(Color(0.16, 0.27, 0.91, alpha=0.22))
    c.circle(W - 10, H - 122, 54, stroke=0, fill=1)

    # Tri-colour edge under header
    bar_y = H - header_h - 4
    c.setFillColor(PRIMARY)
    c.rect(0, bar_y, W * 0.52, 4, stroke=0, fill=1)
    c.setFillColor(CORAL)
    c.rect(W * 0.52, bar_y, W * 0.27, 4, stroke=0, fill=1)
    c.setFillColor(SUN)
    c.rect(W * 0.79, bar_y, W * 0.21, 4, stroke=0, fill=1)

    c.setFillColor(SUN)
    c.setFont(FONT_B, 7.4)
    c.drawString(M, y(35), "PORTFOLIO RESUME  ·  2026", charSpace=1.5)

    c.setFillColor(CREAM)
    c.setFont(FONT_B, 34)
    c.drawString(M - 1, y(75), "Mohammad Sanvi", charSpace=-0.6)

    c.setFillColor(SUN)
    c.setFont(FONT_B, 10.6)
    c.drawString(M, y(98), "JUNIOR MERN STACK DEVELOPER  ·  FRONTEND FOCUS", charSpace=0.5)

    c.setFillColor(Color(0.98, 0.97, 0.93, alpha=0.82))
    c.setFont(FONT_O, 9.6)
    c.drawString(M, y(117), "I build seamless and engaging digital experiences.")

    # Mark
    c.setFillColor(SUN)
    c.circle(W - M - 30, H - 62, 29, stroke=0, fill=1)
    star(c, W - M - 30, H - 62, 18, DARK, rotation=8)

    # ------------------------------------------------------------------- Body
    top = header_h + 30
    lx = M
    lw = LEFT_W

    # Profile
    top = section_title(c, "Profile", lx, top, lw)
    profile_text = (
        "Curiosity and passion got me into programming. Today I work across the full "
        "stack, with a focus on frontend experiences. I enjoy crafting scalable, "
        "maintainable and good-looking web apps, and bringing ideas to life. I am a "
        "dedicated learner and a team player, always looking to grow."
    )
    top = draw_wrapped(c, profile_text, lx, top, lw, size=9.1, leading=12.8)

    # Projects
    top += 8
    top = section_title(c, "Selected projects", lx, top, lw, color=CORAL)

    projects = [
        {
            "index": "01",
            "title": "EventVista",
            "category": "Event booking platform",
            "summary": "A local event platform where people can discover, filter, book and review upcoming events.",
            "stack": ["React", "Tailwind CSS", "Firebase", "Express", "MongoDB"],
            "challenge": "Secure authentication, complex booking logic and dynamic event filtering.",
            "next": "User messaging, real-time notifications and an admin analytics dashboard.",
            "live": "event-vista-431a6.web.app",
            "live_url": "https://event-vista-431a6.web.app/",
            "code": "github.com/mohammadsanvi/eventvista-client",
            "accent": CORAL,
            "soft": CORAL_SOFT,
        },
        {
            "index": "02",
            "title": "RoomsyNest",
            "category": "Roommate finder",
            "summary": "A roommate finder where users add, view and manage listings, with search filters for location and preferences.",
            "stack": ["React", "Node.js", "MongoDB", "Tailwind CSS"],
            "challenge": "Keeping roommate listings in sync in real time.",
            "next": "Maps, chat between users, stronger verification and better dashboard analytics.",
            "live": "roomsy-nest.web.app",
            "live_url": "https://roomsy-nest.web.app",
            "code": "github.com/mohammadsanvi/roomsy-nest-client-site",
            "accent": PRIMARY,
            "soft": PRIMARY_SOFT,
        },
        {
            "index": "03",
            "title": "WanderNest",
            "category": "Tour booking site",
            "summary": "A tour booking site to add, explore and remove tour packages, with guide information and secure booking.",
            "stack": ["React", "Express", "MongoDB", "Tailwind CSS"],
            "challenge": "Dynamic tour data, secure photo uploads and role-based admin controls.",
            "next": "Multi-step booking form, payments and customer feedback.",
            "live": "wandernest-63f5d.web.app",
            "live_url": "https://wandernest-63f5d.web.app",
            "code": "github.com/mohammadsanvi/wander-nest-client",
            "accent": HexColor("#9A6A00"),
            "soft": SUN_SOFT,
        },
    ]

    for i, p in enumerate(projects):
        # `block_top` is the baseline of the project title row.
        block_top = top + 11
        # Index bubble + title
        c.setFillColor(p["soft"])
        c.roundRect(lx, y(block_top + 4), 23, 15, 7.5, stroke=0, fill=1)
        c.setFillColor(p["accent"])
        c.setFont(FONT_B, 7.3)
        c.drawCentredString(lx + 11.5, y(block_top - 0.6), p["index"])

        c.setFillColor(INK)
        c.setFont(FONT_B, 12.2)
        c.drawString(lx + 30, y(block_top), p["title"])

        c.setFillColor(INK_FAINT)
        c.setFont(FONT_B, 6.9)
        c.drawRightString(lx + lw, y(block_top - 0.4), p["category"].upper(), charSpace=0.75)

        # Summary — first baseline 17pt under the title baseline.
        summary_bottom = draw_wrapped(c, p["summary"], lx, block_top + 17, lw, size=8.8, leading=11.9)

        # Stack chips sit a comfortable 6pt below the summary's last baseline.
        chips_bottom = chips(c, lx, summary_bottom + 3, lw, p["stack"], p["soft"], p["accent"],
                             size=7.1, height=14.5, pad=5)

        # Challenge and next step, label and copy share the same baseline.
        label_w = 57
        row_baseline = chips_bottom + 15.5
        c.setFillColor(INK)
        c.setFont(FONT_B, 7.2)
        c.drawString(lx, y(row_baseline), "CHALLENGE", charSpace=0.5)
        top_after = draw_wrapped(c, p["challenge"], lx + label_w, row_baseline, lw - label_w,
                                 size=8.4, leading=11.3, color=INK_SOFT)

        row_baseline = top_after + 1.6
        c.setFillColor(INK)
        c.setFont(FONT_B, 7.2)
        c.drawString(lx, y(row_baseline), "NEXT STEP", charSpace=0.5)
        top_after = draw_wrapped(c, p["next"], lx + label_w, row_baseline, lw - label_w,
                                 size=8.4, leading=11.3, color=INK_SOFT)

        # Links
        link_baseline = top_after + 1.2
        live_label = f"Live  {p['live']}"
        code_label = f"Code  {p['code']}"
        live_w = stringWidth(live_label, FONT_B, 7.4)
        c.setFont(FONT_B, 7.4)
        c.setFillColor(p["accent"])
        c.drawString(lx, y(link_baseline), live_label)
        c.linkURL(p["live_url"], (lx, y(link_baseline + 2), lx + live_w, y(link_baseline - 7)), relative=0)
        dot_x = lx + live_w + 10
        c.setFillColor(INK_FAINT)
        c.setFont(FONT, 7.3)
        c.drawString(dot_x, y(link_baseline), "·")
        code_x = dot_x + 8
        c.setFillColor(INK_SOFT)
        c.drawString(code_x, y(link_baseline), code_label)
        c.linkURL("https://" + p["code"], (code_x, y(link_baseline + 2),
                                            code_x + stringWidth(code_label, FONT, 7.3),
                                            y(link_baseline - 7)), relative=0)

        if i < len(projects) - 1:
            divider = link_baseline + 9
            c.setStrokeColor(LINE)
            c.setLineWidth(0.6)
            c.line(lx, y(divider), lx + lw, y(divider))
            top = divider + 14
        else:
            top = link_baseline + 6

    # ------------------------------------------------------------ Right column
    ry = header_h + 30

    # Contact card
    c.setFillColor(SURFACE)
    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    card_h = 164
    c.roundRect(RIGHT_X, y(ry + card_h), RIGHT_W, card_h, 11, stroke=1, fill=1)
    c.setFillColor(PRIMARY)
    c.setFont(FONT_B, 8.1)
    c.drawString(RIGHT_X + 14, y(ry + 21), "CONTACT", charSpace=1.3)

    contact_rows = [
        ("Email", "mohammadsanvi.dev@gmail.com", "mailto:mohammadsanvi.dev@gmail.com"),
        ("Phone", "+880 17 4702 1220", "tel:+8801747021220"),
        ("WhatsApp", "wa.me/8801747021220", "https://wa.me/8801747021220"),
        ("GitHub", "github.com/mohammadsanvi", "https://github.com/mohammadsanvi"),
        ("LinkedIn", "linkedin.com/in/mohammadsanvi0", "https://linkedin.com/in/mohammadsanvi0"),
        ("Facebook", "facebook.com/mohammadsanvi0", "https://facebook.com/mohammadsanvi0"),
    ]
    cy = ry + 31
    for label, value, url in contact_rows:
        c.setFillColor(INK_FAINT)
        c.setFont(FONT_B, 6.4)
        c.drawString(RIGHT_X + 14, y(cy + 6.8), label.upper(), charSpace=0.8)
        val_size = 8.0
        while stringWidth(value, FONT, val_size) > RIGHT_W - 28 and val_size > 6.4:
            val_size -= 0.2
        c.setFillColor(INK)
        c.setFont(FONT, val_size)
        c.drawString(RIGHT_X + 14, y(cy + 17.4), value)
        c.linkURL(url, (RIGHT_X + 14, y(cy + 20), RIGHT_X + 14 + stringWidth(value, FONT, val_size), y(cy + 7)), relative=0)
        cy += 21.2
    # Accent tab on card
    c.setFillColor(SUN)
    c.roundRect(RIGHT_X + RIGHT_W - 36, y(ry + 18), 22, 6, 3, stroke=0, fill=1)

    # Skills
    ry += card_h + 26
    ry = section_title(c, "Technical skills", RIGHT_X, ry, RIGHT_W, color=PRIMARY)

    skill_groups = [
        ("Frontend", "Interfaces that feel fast, clear and effortless to use.",
         ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"], PRIMARY_SOFT, PRIMARY),
        ("Backend & data", "APIs and data that keep every interaction reliable.",
         ["Node.js", "Express", "MongoDB", "Firebase"], CORAL_SOFT, CORAL),
        ("Tools", "A simple workflow that keeps work clean and shipped.",
         ["Git", "npm"], SUN_SOFT, HexColor("#9A6A00")),
    ]
    for title, blurb, items, soft, accent in skill_groups:
        # `ry` is the baseline for the group title.
        c.setFillColor(INK)
        c.setFont(FONT_B, 9.3)
        c.drawString(RIGHT_X, y(ry), title)
        blurb_bottom = draw_wrapped(c, blurb, RIGHT_X, ry + 12.5, RIGHT_W, size=7.5, leading=10.2,
                                     color=INK_FAINT)
        chips_bottom = chips(c, RIGHT_X, blurb_bottom + 1.5, RIGHT_W, items, soft, accent,
                             size=7.4, height=15.5, gap_x=4.5, gap_y=4.5)
        ry = chips_bottom + 15.5

    # Beyond the code card
    ry += 2
    beyond_items = [
        ("Sports & painting", "Both bring creativity and balance to my life."),
        ("Team player", "A dedicated learner, always looking to grow."),
        ("Frontend focus", "Full-stack foundations with an eye for interface craft."),
    ]

    # Lay out the card contents first so the dark panel can wrap them exactly.
    by = ry + 40
    beyond_layout = []
    last_baseline = by
    for title, text in beyond_items:
        lines = wrap(text, FONT, 7.7, RIGHT_W - 40)
        beyond_layout.append((title, lines, by))
        last_baseline = by + 11.5 + (len(lines) - 1) * 10.4
        by = last_baseline + 17
    beyond_h = last_baseline + 14 - ry

    c.setFillColor(DARK)
    c.roundRect(RIGHT_X, y(ry + beyond_h), RIGHT_W, beyond_h, 11, stroke=0, fill=1)
    c.setFillColor(SUN)
    c.setFont(FONT_B, 8.1)
    c.drawString(RIGHT_X + 14, y(ry + 21), "BEYOND THE CODE", charSpace=1.3)
    star(c, RIGHT_X + RIGHT_W - 23, y(ry + 18), 6.4, SUN, rotation=10)

    for title, lines, title_baseline in beyond_layout:
        c.setFillColor(SUN)
        c.circle(RIGHT_X + 16.5, y(title_baseline - 2.8), 1.7, stroke=0, fill=1)
        c.setFillColor(CREAM)
        c.setFont(FONT_B, 8.2)
        c.drawString(RIGHT_X + 24, y(title_baseline), title)
        c.setFillColor(HexColor("#C9CEE4"))
        c.setFont(FONT, 7.7)
        for n, line in enumerate(lines):
            c.drawString(RIGHT_X + 24, y(title_baseline + 11.5 + n * 10.4), line)

    # Availability mini note
    ry += beyond_h + 22
    c.setFillColor(INK_FAINT)
    c.setFont(FONT_B, 6.6)
    c.drawString(RIGHT_X, y(ry), "OPEN TO", charSpace=1.0)
    draw_wrapped(
        c,
        "Frontend and full-stack opportunities, collaborations and freelance projects.",
        RIGHT_X, ry + 12.5, RIGHT_W, size=8.4, leading=11.6, color=INK_SOFT
    )

    # ------------------------------------------------------------------ Footer
    foot_top = 806
    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    c.line(M, y(foot_top), W - M, y(foot_top))
    c.setFillColor(INK_FAINT)
    c.setFont(FONT, 7.6)
    c.drawString(M, y(foot_top + 16), "© 2026 Mohammad Sanvi")
    c.drawRightString(W - M, y(foot_top + 16), "Junior MERN stack developer  ·  mohammadsanvi.dev@gmail.com")

    c.showPage()
    c.save()
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes), content bottom ~{top:.1f} pt")


if __name__ == "__main__":
    build()
