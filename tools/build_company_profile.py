from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    Image,
    KeepTogether,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "ss-integration-company-profile.pdf"
TMP = ROOT / "tmp" / "pdfs"

BLUE = colors.HexColor("#076ABB")
BLUE_DARK = colors.HexColor("#055A9A")
BLUE_PALE = colors.HexColor("#EAF4FB")
INK = colors.HexColor("#1A2332")
MUTED = colors.HexColor("#526172")
LINE = colors.HexColor("#D6E5F0")
PAPER = colors.HexColor("#FAFCFE")


def register_fonts():
    regular = Path(r"C:\Windows\Fonts\THSarabunNew.ttf")
    bold = Path(r"C:\Windows\Fonts\THSarabunNew Bold.ttf")
    if not regular.exists() or not bold.exists():
        raise FileNotFoundError("TH Sarabun New fonts are required to build the bilingual profile")
    pdfmetrics.registerFont(TTFont("SSI-Regular", str(regular)))
    pdfmetrics.registerFont(TTFont("SSI-Bold", str(bold)))
    pdfmetrics.registerFontFamily(
        "SSI",
        normal="SSI-Regular",
        bold="SSI-Bold",
        italic="SSI-Regular",
        boldItalic="SSI-Bold",
    )


def styles():
    base = getSampleStyleSheet()
    return {
        "eyebrow": ParagraphStyle(
            "Eyebrow",
            parent=base["Normal"],
            fontName="SSI-Bold",
            fontSize=12,
            leading=14,
            textColor=BLUE_DARK,
            spaceAfter=5,
            wordWrap="CJK",
        ),
        "title": ParagraphStyle(
            "Title",
            parent=base["Title"],
            fontName="SSI-Bold",
            fontSize=29,
            leading=31,
            textColor=INK,
            alignment=TA_LEFT,
            spaceAfter=9,
            wordWrap="CJK",
        ),
        "tagline": ParagraphStyle(
            "Tagline",
            parent=base["Normal"],
            fontName="SSI-Regular",
            fontSize=15,
            leading=18,
            textColor=BLUE_DARK,
            spaceAfter=14,
            wordWrap="CJK",
        ),
        "body": ParagraphStyle(
            "Body",
            parent=base["BodyText"],
            fontName="SSI-Regular",
            fontSize=13,
            leading=17,
            textColor=MUTED,
            spaceAfter=10,
            wordWrap="CJK",
        ),
        "section": ParagraphStyle(
            "Section",
            parent=base["Heading2"],
            fontName="SSI-Bold",
            fontSize=18,
            leading=21,
            textColor=INK,
            spaceBefore=8,
            spaceAfter=10,
            wordWrap="CJK",
        ),
        "fact_label": ParagraphStyle(
            "FactLabel",
            parent=base["Normal"],
            fontName="SSI-Regular",
            fontSize=10.5,
            leading=12,
            textColor=MUTED,
            wordWrap="CJK",
        ),
        "fact_value": ParagraphStyle(
            "FactValue",
            parent=base["Normal"],
            fontName="SSI-Bold",
            fontSize=14,
            leading=16,
            textColor=INK,
            wordWrap="CJK",
        ),
        "service": ParagraphStyle(
            "Service",
            parent=base["Normal"],
            fontName="SSI-Regular",
            fontSize=12.5,
            leading=16,
            textColor=INK,
            leftIndent=8,
            wordWrap="CJK",
        ),
        "note": ParagraphStyle(
            "Note",
            parent=base["Normal"],
            fontName="SSI-Regular",
            fontSize=10,
            leading=13,
            textColor=MUTED,
            wordWrap="CJK",
        ),
        "footer": ParagraphStyle(
            "Footer",
            parent=base["Normal"],
            fontName="SSI-Regular",
            fontSize=9.5,
            leading=12,
            textColor=MUTED,
            alignment=TA_CENTER,
            wordWrap="CJK",
        ),
    }


def header_footer(canvas, doc):
    canvas.saveState()
    width, height = A4
    canvas.setFillColor(BLUE)
    canvas.rect(0, height - 7 * mm, width, 7 * mm, fill=1, stroke=0)
    canvas.setStrokeColor(LINE)
    canvas.line(18 * mm, 14 * mm, width - 18 * mm, 14 * mm)
    canvas.setFillColor(MUTED)
    canvas.setFont("SSI-Regular", 9)
    canvas.drawString(18 * mm, 9 * mm, "SS Integration Co., Ltd. | ssintegration.co.th")
    canvas.drawRightString(width - 18 * mm, 9 * mm, f"Page {doc.page}")
    canvas.restoreState()


def fact_cell(label, value, style_map):
    return [
        Paragraph(label, style_map["fact_label"]),
        Spacer(1, 2),
        Paragraph(value, style_map["fact_value"]),
    ]


def facts_table(facts, style_map):
    data = [
        [fact_cell(*facts[0], style_map), fact_cell(*facts[1], style_map)],
        [fact_cell(*facts[2], style_map), fact_cell(*facts[3], style_map)],
    ]
    table = Table(data, colWidths=[82 * mm, 82 * mm], hAlign="LEFT")
    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), BLUE_PALE),
                ("BOX", (0, 0), (-1, -1), 0.7, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.7, LINE),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 12),
                ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ("TOPPADDING", (0, 0), (-1, -1), 9),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 9),
            ]
        )
    )
    return table


def services_table(items, style_map):
    rows = []
    for index in range(0, len(items), 2):
        left = Paragraph(f"<b>{index + 1:02d}</b>&nbsp;&nbsp;{items[index]}", style_map["service"])
        right = Paragraph(f"<b>{index + 2:02d}</b>&nbsp;&nbsp;{items[index + 1]}", style_map["service"])
        rows.append([left, right])
    table = Table(rows, colWidths=[82 * mm, 82 * mm], hAlign="LEFT")
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LINEBELOW", (0, 0), (-1, -2), 0.5, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ("TOPPADDING", (0, 0), (-1, -1), 8),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
            ]
        )
    )
    return table


def profile_page(language, style_map):
    thai = language == "th"
    logo = Image(str(ROOT / "img" / "SSI.png"), width=64 * mm, height=21 * mm)
    logo.hAlign = "LEFT"

    if thai:
        eyebrow = "โปรไฟล์บริษัท"
        title = "บริษัท เอส เอส อินทีเกรชัน จำกัด"
        tagline = "Your Partner In Mechanical & Electrical Service Installation"
        overview = (
            "ผู้ให้บริการออกแบบ ติดตั้ง และบำรุงรักษาระบบวิศวกรรมประกอบอาคาร "
            "ครอบคลุมงานระบบไฟฟ้า เครื่องกล สุขาภิบาล และระบบควบคุมอาคาร "
            "สำหรับอาคารพาณิชย์ โรงพยาบาล โรงแรม โรงงาน และโครงการเฉพาะทาง"
        )
        facts_heading = "ข้อมูลบริษัท"
        facts = [
            ("เลขทะเบียนบริษัท", "0115541002191"),
            ("ก่อตั้ง", "พ.ศ. 2541 (1998)"),
            ("ทุนจดทะเบียน", "50,000,000 บาท"),
            ("ข้อมูลมาตรฐานในเอกสารบริษัท", "ISO 9001:2000"),
        ]
        services_heading = "ขอบเขตบริการ"
        services = [
            "ระบบไฟฟ้าและสื่อสาร",
            "ระบบปรับอากาศและระบายอากาศ (HVAC)",
            "ระบบประปาและสุขาภิบาล",
            "ระบบอัตโนมัติและบริหารจัดการอาคาร (BAS/BMS)",
            "บริการบำรุงรักษาระบบอาคาร",
            "ที่ปรึกษาและออกแบบด้านวิศวกรรม",
        ]
        approach_heading = "แนวทางการทำงาน"
        approach = (
            "บริษัทให้ความสำคัญกับคุณภาพ ความปลอดภัย ความรับผิดชอบ และการส่งมอบงานตรงเวลา "
            "โดยประสานงานกับเจ้าของโครงการ ที่ปรึกษา และผู้รับเหมาที่เกี่ยวข้องตลอดกระบวนการ"
        )
        note = (
            "ข้อมูลฉบับนี้จัดทำจากข้อมูลบริษัทที่มีอยู่ ณ วันที่ 20 สิงหาคม 2026 "
            "กรุณาติดต่อบริษัทเพื่อขอเอกสารรับรองหรือใบอนุญาตฉบับปัจจุบันที่เกี่ยวข้องกับขอบเขตงาน"
        )
        contact = (
            "40/14 อาคารบางนาทาวเวอร์ ซี หมู่ที่ 12 ถนนบางนา-ตราด ตำบลบางแก้ว "
            "อำเภอบางพลี จังหวัดสมุทรปราการ 10540<br/>"
            "โทร +66(0) 2 751-9100-2 | Estimate@ssintegration.co.th"
        )
    else:
        eyebrow = "COMPANY PROFILE"
        title = "SS Integration Co., Ltd."
        tagline = "Your Partner In Mechanical & Electrical Service Installation"
        overview = (
            "An integrated building-engineering contractor providing design, installation, and maintenance "
            "for electrical, mechanical, plumbing, and building automation systems across commercial, "
            "healthcare, hospitality, industrial, and specialist facilities."
        )
        facts_heading = "Company information"
        facts = [
            ("Company registration", "0115541002191"),
            ("Established", "1998"),
            ("Registered capital", "THB 50,000,000"),
            ("Quality reference in company materials", "ISO 9001:2000"),
        ]
        services_heading = "Service coverage"
        services = [
            "Electrical and communication systems",
            "Heating, ventilation, and air conditioning (HVAC)",
            "Plumbing and sanitary systems",
            "Building automation and management systems (BAS/BMS)",
            "Building-system maintenance",
            "Engineering consultation and design",
        ]
        approach_heading = "How we work"
        approach = (
            "Our approach emphasizes quality, safety, accountability, and on-time delivery, with coordinated "
            "communication among project owners, consultants, and other contractors throughout the project."
        )
        note = (
            "This profile is based on existing company information as of 20 August 2026. "
            "Please contact the company for current certificates or licenses relevant to a specific project scope."
        )
        contact = (
            "40/14 Bangna Tower C, Moo 12, Bangna-Trad Road, Bangkaew, Bangplee, "
            "Samutprakarn 10540, Thailand<br/>"
            "Tel +66(0) 2 751-9100-2 | Estimate@ssintegration.co.th"
        )

    return [
        logo,
        Spacer(1, 5 * mm),
        Paragraph(eyebrow, style_map["eyebrow"]),
        Paragraph(title, style_map["title"]),
        Paragraph(tagline, style_map["tagline"]),
        Paragraph(overview, style_map["body"]),
        Spacer(1, 2 * mm),
        Paragraph(facts_heading, style_map["section"]),
        facts_table(facts, style_map),
        Spacer(1, 5 * mm),
        Paragraph(services_heading, style_map["section"]),
        services_table(services, style_map),
        Spacer(1, 5 * mm),
        KeepTogether(
            [
                Paragraph(approach_heading, style_map["section"]),
                Paragraph(approach, style_map["body"]),
                Paragraph(note, style_map["note"]),
            ]
        ),
        Spacer(1, 5 * mm),
        Paragraph(contact, style_map["footer"]),
    ]


def build():
    register_fonts()
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    TMP.mkdir(parents=True, exist_ok=True)
    style_map = styles()
    doc = SimpleDocTemplate(
        str(OUTPUT),
        pagesize=A4,
        rightMargin=18 * mm,
        leftMargin=18 * mm,
        topMargin=18 * mm,
        bottomMargin=19 * mm,
        title="SS Integration Company Profile",
        author="SS Integration Co., Ltd.",
        subject="Bilingual company profile",
    )
    story = profile_page("th", style_map) + [PageBreak()] + profile_page("en", style_map)
    doc.build(story, onFirstPage=header_footer, onLaterPages=header_footer)
    print(OUTPUT)


if __name__ == "__main__":
    build()
