"""Ảnh cuộn cho thẻ S3 (Gói A, ref Lula Sites R19-8, 29/12).
Nguồn (không lên repo): assets/live/full/1crm-full.png, 1crm-m-full.png (chụp 1office.vn/1crm 29/12),
ai-report-full.png (file báo cáo mẫu Ngọc gửi 25/12, công ty giả định Hồng Hà; chụp 1400 px). Ảnh Lead gen + Vincom ghép từ src/img đã duyệt.
Chạy: python3 -I tools/make_roll_images.py  → src/img/home/roll-*.webp
"""
from pathlib import Path
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ROOT = Path(__file__).resolve().parent.parent
LIVE, IMG, OUT = ROOT / 'assets/live/full', ROOT / 'src/img', ROOT / 'src/img/home'

def fitw(im, w): return im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
def fith(im, h): return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
def save(im, name, q=80):
    p = OUT / name; im.convert('RGB').save(p, 'WEBP', quality=q, method=6); print(name, im.size, p.stat().st_size // 1024, 'KB')

# LP 1Office: trang 1CRM, bỏ khối FAQ + chân trang (giữ ~81% đầu)
d = Image.open(LIVE / '1crm-full.png'); save(fitw(d.crop((0, 0, d.width, int(d.height * .815))), 760), 'roll-1crm-d.webp', 78)
m = Image.open(LIVE / '1crm-m-full.png'); save(fitw(m.crop((0, 0, m.width, int(m.height * .44))), 260), 'roll-1crm-m.webp', 78)
# AI: báo cáo AI Readiness mẫu (demo case 3)
r = Image.open(LIVE / 'ai-report-full.png'); save(fitw(r.crop((0, 0, r.width, 2920)), 760), 'roll-ai-report.webp', 80)  # bỏ khối CTA cuối (hotline)
# Lead gen: LP ebook → 4 email nurture, xếp dọc
parts = [fitw(Image.open(IMG / 'case2/lp-ebook-xd.webp'), 760)] + [fitw(Image.open(IMG / f'case2/email-{i}.webp'), 760) for i in range(1, 5)]
gap = 16; H = sum(p.height for p in parts) + gap * (len(parts) - 1)
c = Image.new('RGB', (760, H), (238, 244, 255)); y = 0
for p in parts: c.paste(p, (0, y)); y += p.height + gap
save(c, 'roll-leadgen.webp', 80)
# Vincom: dải ngang các ấn phẩm (cover → social → MyVincom → web)
names = ['dream-christmas-cover', 'social-4', 'myvincom-newyear', 'social-5', 'web-mango', 'social-2']
def cover186(im):  # ảnh bìa cắt đúng tỉ lệ khung thẻ (16 / 8.6), tâm dọc 40% như CSS cũ → lúc đứng yên giống hệt trước
    h = round(im.width / (16 / 8.6)); top = round((im.height - h) * .4); return im.crop((0, top, im.width, top + h))
parts = [fith(cover186(Image.open(IMG / f'vincom/{names[0]}.webp')), 632)] + [fith(Image.open(IMG / f'vincom/{n}.webp'), 632) for n in names[1:]]
W = sum(p.width for p in parts) + gap * (len(parts) - 1)
c = Image.new('RGB', (W, 632), (253, 238, 246)); x = 0
for p in parts: c.paste(p, (x, 0)); x += p.width + gap
save(c, 'roll-vincom.webp', 74)
