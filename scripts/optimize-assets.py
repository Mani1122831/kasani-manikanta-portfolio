import pathlib
from PIL import Image

artifact_dir = pathlib.Path(r"C:\Users\91991\.gemini\antigravity\brain\9b1eebfd-86b7-45b7-95ed-791ceab3a3fd")
out_dir = pathlib.Path(r"D:\best-website\public\images\projects")
out_dir.mkdir(parents=True, exist_ok=True)

mapping = {
    "agritrade_1796574040819.jpg": "agritrade-hub-ai.webp",
    "foodova_1796574121804.jpg": "foodova.webp",
    "resume_analyzer_1796574184412.jpg": "ai-resume-analyzer.webp",
    "support_chatbot_1796574204533.jpg": "ai-customer-support-chatbot.webp",
    "coding_assistant_1796574195250.jpg": "ai-coding-assistant.webp",
    "agentic_rag_1796574131375.jpg": "enterprise-agentic-rag.webp",
}

for src_name, dest_name in mapping.items():
    src = artifact_dir / src_name
    dest = out_dir / dest_name
    with Image.open(src) as im:
        im = im.convert("RGB")
        im.thumbnail((1280, 720), Image.Resampling.LANCZOS)
        im.save(dest, format="WEBP", quality=82, method=6)
    print(f"{dest_name}: {src.stat().st_size} -> {dest.stat().st_size} bytes ({im.size})")
