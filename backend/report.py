
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle
)
from reportlab.lib.units import mm
from datetime import datetime
from xml.sax.saxutils import escape
import os


def generate_inspection_report(data, related_records=None):

    related_records = related_records or []

    # Create reports folder
    reports_folder = os.path.join(
        os.path.dirname(__file__),
        "..",
        "reports"
    )

    os.makedirs(reports_folder, exist_ok=True)

    # Generate filename
    inspection_id = data.get("inspection_id", "PCB-X-Inspection")

    safe_id = "".join(
        character if character.isalnum() or character in "-_"
        else "_"
        for character in str(inspection_id)
    )

    filename = f"{safe_id}_report.pdf"
    file_path = os.path.join(reports_folder, filename)

    # Status colours
    status = str(data.get("status", "N/A")).upper()
        # Keep only re-inspection records belonging to this failed inspection
    if status == "FAIL":
        original_component = str(data.get("component", "")).strip()

        related_records = [
            record for record in related_records
            if str(record.get("inspection_type", "")).strip() == "Re-inspection"
            and str(record.get("component", "")).strip() == original_component
        ]
    else:
        related_records = []

    status_colors = {
        "PASS": colors.HexColor("#16803C"),
        "REVIEW": colors.HexColor("#D97706"),
        "FAIL": colors.HexColor("#DC2626")
    }

    status_color = status_colors.get(
        status,
        colors.HexColor("#263B80")
    )

    # PDF document
    pdf = SimpleDocTemplate(
        file_path,
        pagesize=A4,
        rightMargin=20 * mm,
        leftMargin=20 * mm,
        topMargin=20 * mm,
        bottomMargin=25 * mm
    )

    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        "ReportTitle",
        parent=styles["Title"],
        alignment=TA_CENTER,
        textColor=colors.HexColor("#263B80"),
        fontSize=20,
        leading=25
    )

    subtitle_style = ParagraphStyle(
        "Subtitle",
        parent=styles["Normal"],
        alignment=TA_CENTER,
        fontSize=9
    )

    section_style = ParagraphStyle(
        "Section",
        parent=styles["Heading2"],
        textColor=colors.HexColor("#263B80"),
        spaceBefore=8,
        spaceAfter=8
    )

    story = []

    # Report header
    story.append(
        Paragraph("PCB-X ENGINEERING INSPECTION REPORT", title_style)
    )

    story.append(Spacer(1, 8))

    story.append(
        Paragraph(
            "AI-Powered PCB Engineering and Autonomous Inspection System",
            subtitle_style
        )
    )

    story.append(Spacer(1, 20))

    # 1. Inspection Details
    story.append(
        Paragraph("1. Inspection Details", section_style)
    )

    details = [
        ["Field", "Inspection Information"],
        ["Inspection ID", escape(str(data.get("inspection_id", "N/A")))],
        ["Report Date", datetime.now().strftime("%d-%m-%Y %H:%M:%S")],
        ["Component", escape(str(data.get("component", "N/A")))],
        ["Inspection Type", escape(str(data.get("inspection_type", "Initial Inspection")))],
        ["Final Status", status]
    ]

    details_table = Table(
        details,
        colWidths=[55 * mm, 100 * mm]
    )

    details_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#263B80")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("BACKGROUND", (0, 5), (-1, 5), status_color),
        ("TEXTCOLOR", (0, 5), (-1, 5), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
        ("PADDING", (0, 0), (-1, -1), 8),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE")
    ]))

    story.append(details_table)
    story.append(Spacer(1, 18))

    # 2. Defect Analysis
    story.append(
        Paragraph("2. Defect Analysis", section_style)
    )

    defects = [
        ["Parameter", "Result"],
        ["Defect Type", escape(str(data.get("defect_type", "None")))],
        ["Deviation", f"{data.get('deviation_mm', 0)} mm"],
        ["Angle Difference", f"{data.get('angle_difference', 0)} degrees"],
        ["Severity", escape(str(data.get("severity", "N/A")))]
    ]

    defect_table = Table(
        defects,
        colWidths=[55 * mm, 100 * mm]
    )

    defect_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#263B80")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
        ("PADDING", (0, 0), (-1, -1), 8)
    ]))

    story.append(defect_table)
    story.append(Spacer(1, 18))

    # 3. AI Explanation
    story.append(
        Paragraph("3. AI Inspection Explanation", section_style)
    )

    explanation = escape(
        str(data.get("explanation", "No explanation available."))
    )

    story.append(
        Paragraph(explanation, styles["Normal"])
    )

    story.append(Spacer(1, 15))

    # 4. Suggested Correction
    story.append(
        Paragraph("4. Suggested Correction", section_style)
    )

    correction = escape(
        str(data.get("correction", "No correction available."))
    )

    story.append(
        Paragraph(correction, styles["Normal"])
    )

    story.append(Spacer(1, 18))

    # 5. Re-inspection Details
    story.append(
        Paragraph("5. Re-inspection Details", section_style)
    )

    if related_records:

        reinspection_data = [
            ["Inspection ID", "Component", "Status", "Deviation"]
        ]

        for record in related_records:
            reinspection_data.append([
                escape(str(record.get("inspection_id", "N/A"))),
                escape(str(record.get("component", "N/A"))),
                escape(str(record.get("status", "N/A"))),
                f"{record.get('deviation_mm', 0)} mm"
            ])

        reinspection_table = Table(
            reinspection_data,
            colWidths=[48 * mm, 32 * mm, 32 * mm, 43 * mm]
        )

        reinspection_table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#263B80")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
            ("PADDING", (0, 0), (-1, -1), 7)
        ]))

        story.append(reinspection_table)

    else:
        story.append(
            Paragraph(
                "No related re-inspection records were supplied for this report.",
                styles["Normal"]
            )
        )

    story.append(Spacer(1, 18))

    # 6. Final Inspection Conclusion
    story.append(
        Paragraph("6. Final Inspection Conclusion", section_style)
    )

    if status == "FAIL" and any(
        record.get("status") == "PASS"
        for record in related_records
    ):
        conclusion = (
            "The initial inspection detected defects. "
            "After corrective action, the re-inspection passed. "
            "The PCB is verified as corrected in this simulated workflow."
        )
    else:
        conclusion = {
            "PASS": "The inspected record has a PASS status.",
            "REVIEW": "The inspected record requires further review.",
            "FAIL": "The inspected record has a FAIL status. Corrective action is recommended."
        }.get(status, "The inspection status is not available.")

    conclusion_style = ParagraphStyle(
        "Conclusion",
        parent=styles["Normal"],
        textColor=status_color,
        fontSize=11,
        leading=16
    )

    story.append(
        Paragraph(escape(conclusion), conclusion_style)
    )

    story.append(Spacer(1, 20))

    story.append(
        Paragraph(
            "Generated by PCB-X Inspection System",
            subtitle_style
        )
    )

    # Footer with page number
    def add_footer(canvas, document):
        canvas.saveState()
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(colors.grey)

        canvas.drawString(
            20 * mm,
            12 * mm,
            "PCB-X | Engineering Inspection Report"
        )

        canvas.drawRightString(
            A4[0] - 20 * mm,
            12 * mm,
            f"Page {document.page}"
        )

        canvas.restoreState()

    # Build PDF
    pdf.build(
        story,
        onFirstPage=add_footer,
        onLaterPages=add_footer
    )

    return file_path
