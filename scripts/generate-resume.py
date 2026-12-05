import pathlib

lines = [
    ("B", 16, "KASANI MANIKANTA"),
    ("N", 10, "Aspiring AI Engineer | Full-Stack Developer | Generative AI Developer"),
    ("N", 9, "Guntur, Andhra Pradesh, India  |  kasanimanikanta2005@gmail.com  |  +91 7013233556"),
    ("N", 9, "GitHub: github.com/Mani1122831  |  LinkedIn: linkedin.com/in/kasani-manikanta-377a99336"),
    ("S", 8, ""),
    ("B", 11, "CAREER PROFILE"),
    ("N", 9.5, "Final-year B.Tech Computer Science and Engineering student (graduating 2027) focused on"),
    ("N", 9.5, "Generative AI, Agentic AI, RAG pipelines, and full-stack product engineering."),
    ("S", 6, ""),
    ("B", 11, "EDUCATION"),
    ("B", 9.5, "B.Tech - Computer Science and Engineering | KHIT, JNTU (Expected 2027) | CGPA: 8.04 / 10"),
    ("N", 9.5, "Intermediate - MPC | Sri Chaitanya Junior College, Guntur (2023) | 88%"),
    ("N", 9.5, "Secondary School Education | SHKVPBR School (2021) | 79%"),
    ("S", 6, ""),
    ("B", 11, "TECHNICAL SKILLS"),
    ("N", 9.5, "Programming: Python, Java, C, C++, SQL, JavaScript"),
    ("N", 9.5, "Frontend: HTML5, CSS3, JavaScript, Responsive Web Design"),
    ("N", 9.5, "AI / ML & GenAI: Generative AI, Google Gemini, NLP, BERT, Transformers, RAG, AI Agents, LangChain"),
    ("N", 9.5, "Cloud & Tools: Google Cloud Platform, Streamlit, MongoDB, PostgreSQL, Git, GitHub, VS Code, Jupyter"),
    ("N", 9.5, "CS Fundamentals: DSA, Computer Networks, DBMS, OOP, Machine Learning, Cloud Computing"),
    ("S", 6, ""),
    ("B", 11, "SELECTED PROJECTS"),
    ("B", 9.5, "1. AgriTrade Hub AI (SIH 2026 - SIH26033) | React, TypeScript, Express, MongoDB, Gemini"),
    ("N", 9, "   Intelligent agricultural marketplace connecting farmers/FPOs with buyers, OTP auth, Leaflet"),
    ("N", 9, "   logistics visualization, voice assistant & Google Sheets sync. Live: agritadehub.vercel.app"),
    ("B", 9.5, "2. FOODOVA | React, Node.js, Express, MongoDB, Google Gemini, Nodemailer"),
    ("N", 9, "   Full-stack food e-commerce app with OTP recovery, order receipts, Gemini assistant & gesture UI."),
    ("B", 9.5, "3. AI Resume Analyzer | Python, Streamlit, Google Gemini, pypdf"),
    ("N", 9, "   Evidence-based PDF resume vs job description analyzer with prompt-injection guards & reports."),
    ("B", 9.5, "4. AI Customer Support Chatbot (Smartify AI) | Python, Streamlit, Gemini, NumPy, pypdf"),
    ("N", 9, "   PDF-grounded RAG support assistant using chunking & cosine similarity with page citations."),
    ("B", 9.5, "5. AI Coding Assistant | Python, Streamlit, Google Gemini, MongoDB"),
    ("N", 9, "   7-mode coding assistant with bcrypt auth, reset tokens & secret redaction before persistence."),
    ("B", 9.5, "6. Enterprise Agentic RAG | Python, FastAPI, Gemini/Vertex AI, PostgreSQL (pgvector), Redis, Next.js"),
    ("N", 9, "   Multi-agent RAG architecture with hybrid vector+BM25 retrieval, RBAC & safety evaluation."),
    ("S", 6, ""),
    ("B", 11, "INTERNSHIPS & LEARNING PROGRAMS"),
    ("N", 9, "APSCHE Virtual Internship | L4 Solutions Internship | AI/ML Internship | NPTEL HCI"),
    ("N", 9, "Google Cloud Generative AI Learning Program | Google Cloud Learning Programs | CodeTantra | CII AI/ML"),
    ("N", 9, "Languages: English, Telugu, Hindi"),
]


def pdf_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


stream_cmds = ["BT"]
y = 795
for kind, size, text in lines:
    if kind == "S":
        y -= size
        continue
    font = "/F2" if kind == "B" else "/F1"
    stream_cmds.append(f"{font} {size} Tf")
    stream_cmds.append(f"1 0 0 1 46 {y} Tm")
    stream_cmds.append(f"({pdf_escape(text)}) Tj")
    y -= size + 5.2
stream_cmds.append("ET")
stream = "\n".join(stream_cmds).encode("latin-1", errors="replace")

objs = [
    b"1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
    b"2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n",
    b"3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >> endobj\n",
    f"4 0 obj << /Length {len(stream)} >> stream\n".encode() + stream + b"\nendstream endobj\n",
    b"5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n",
    b"6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n",
]

out = bytearray(b"%PDF-1.4\n")
offsets = []
for obj in objs:
    offsets.append(len(out))
    out.extend(obj)
xref_pos = len(out)
out.extend(f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n".encode())
for off in offsets:
    out.extend(f"{off:010d} 00000 n \n".encode())
out.extend(f"trailer << /Size {len(objs) + 1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode())

dest = pathlib.Path(r"D:\best-website\public\resume\Kasani_Manikanta_Resume.pdf")
dest.parent.mkdir(parents=True, exist_ok=True)
dest.write_bytes(out)
print(f"Generated PDF: {dest} ({len(out)} bytes, final y={y})")
