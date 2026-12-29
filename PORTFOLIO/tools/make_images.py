"""Xuất lại ảnh WebP từ ảnh gốc (29/12, Ngọc: "ảnh cắt xấu, độ nét kém").
Dùng (từ PORTFOLIO):  python3 -I tools/make_images.py [--only <chuỗi>]  → ghi đè src/img/…, cập nhật width/height trong src/sections/*.html
Gốc nằm ở assets/ (không lên repo). Mục tiêu: ảnh ≥ 2 × cỡ hiển thị lớn nhất (màn hình nét cao) khi ảnh gốc đủ lớn; WebP q86.
- R(src, w): thu nhỏ cả ảnh về rộng w (không phóng to quá ảnh gốc).
- C(src, box, w): cắt vùng box (toạ độ ảnh gốc) rồi thu nhỏ.
- FULL(src, w): ảnh chụp cả trang; rút các khoảng trống phẳng > 420 px (khối cuộn ghim khi chụp) còn 140 px.
- PHONE(src, box, ratio, w, bg): cắt vùng box, đặt lên nền bg theo tỉ lệ khung điện thoại (không cắt chữ hai bên)."""
import pathlib, re, sys
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
A, IMG = ROOT / 'assets', ROOT / 'src' / 'img'
LIVE, PORT, PICK, DE = A / 'live', A / 'anh-port-2412', A / 'case2-pick', A / 'de-nocode-cho-golive' / 'cap'
MK = PORT / 'Make.com'


def R(src, w): return ('R', src, None, w)
def C(src, box, w, fill=None): return ('C', src, (box, fill), w)
def FULL(src, w): return ('F', src, None, w)
def PHONE(src, box, ratio, w, bg): return ('P', src, (box, ratio, bg), w)


SPEC = {
    # Case 1 · Ba nhóm trang (thẻ 16:10, hiện ~363 px)
    **{f'case1/ba-nhom/{n}.webp': R(LIVE / f'{n}-desktop-fold.png', 960) for n in ['1crm', '1work', 'ceo', 'nhan-su', 'san-xuat', 'sme', 'thiet-ke-thi-cong', 'van-hanh']},
    'case1/ba-nhom/1sign.webp': R(LIVE / '1sign-v2-desktop-fold.png', 960),
    'case1/ba-nhom/de-hub.webp': R(DE / 'de-hub-first.png', 960),
    'case1/ba-nhom/nocode.webp': R(DE / 'nocode-first.png', 960),
    'case1/1crm-desktop.webp': R(LIVE / '1crm-desktop-fold.png', 1440),
    'case1/1crm-mobile.webp': R(LIVE / '1crm-mobile-fold.png', 600),
    # Case 1 · Đầu ra: khung trình duyệt cuộn cả trang (hiện ~721 px) + điện thoại (~218 px)
    'case1/dau-ra/1work-d.webp': FULL(LIVE / 'full' / '1work-full.png', 1200),
    'case1/dau-ra/ceo-d.webp': FULL(LIVE / 'full' / 'ceo-full.png', 1200),
    'case1/dau-ra/sx-d.webp': FULL(LIVE / 'full' / 'sx-full.png', 1200),
    'case1/dau-ra/de-hub-d.webp': FULL(DE / 'de-hub-full.png', 1200),
    'case1/dau-ra/de-sub-d.webp': FULL(DE / 'de-content-full.png', 1200),
    'case1/dau-ra/nocode-d.webp': FULL(DE / 'nocode-full.png', 1200),
    'case1/dau-ra/1work-m.webp': R(LIVE / '1work-mobile-fold.png', 560),
    'case1/dau-ra/ceo-m.webp': R(LIVE / 'ceo-mobile-fold.png', 560),
    'case1/dau-ra/sx-m.webp': R(LIVE / 'san-xuat-mobile-fold.png', 560),
    'case1/dau-ra/de-hub-m.webp': R(DE / 'de-hub-m.png', 560),
    'case1/dau-ra/de-sub-m.webp': R(DE / 'de-content-m.png', 560),
    'case1/dau-ra/nocode-m.webp': R(DE / 'nocode-m.png', 560),
    # Trang chủ + chung
    'avatar.webp': R(PORT / 'avatar.jpg', 600),
    'home/icp-research.webp': R(PORT / 'icp-guideline-overview.jpg', 1400),
    'home/ai-readiness-report.webp': R(PORT / 'ai-readiness-report-overview.jpg', 1400),
    # Case Lead gen
    **{f'case2/email-{i}.webp': R(PICK / f'abm-email-{i}.jpg', 1400) for i in range(1, 5)},
    'case2/ad-li-lld.webp': R(PORT / 'b2b-linkedin-ebook4.jpg', 1180),
    'case2/ad-li-xd.webp': R(PICK / 'b2b-linkedin-project-cost.jpg', 1400),
    'case2/lp-ebook-sx.webp': R(PICK / 'b2b-workforce-ebook-ldp.jpg', 1567),
    # Case AI
    'ai/icp-process.webp': R(PORT / 'icp-process-overview.jpg', 1600),
    'ai/icp-process-1.webp': R(PORT / 'icp-process-detail-1.jpg', 1600),
    'ai/icp-process-2.webp': R(PORT / 'icp-process-detail-2.jpg', 1600),
    'ai/icp-tracking.webp': R(PORT / 'icp-tracking-overview.jpg', 1600),
    'ai/icp-tracking-1.webp': R(PORT / 'icp-tracking-detail-1.jpg', 1600),
    # Case Vincom
    'vincom/myvincom-newyear.webp': PHONE(PORT / 'seasonal-myvincom-newyear.jpg', (66, 176, 1134, 1430), 9 / 13, 810, None),
    'vincom/web-mango.webp': R(PORT / 'seasonal-website-mango.jpg', 960),
    'vincom/web-parfois.webp': R(PORT / 'seasonal-website-parfois.jpg', 960),
    'vincom/vc-proof-content.webp': R(PORT / 'vcreator-proof-content-analysis.png', 1600),
    'vincom/vc-proof-kpi.webp': R(PORT / 'vcreator-proof-kpi-tracking.png', 1600),
    'vincom/dc-flow.webp': R(PORT / 'dream-christmas-operating-flow.jpg', 1600),
    'vincom/dc-training.webp': R(PORT / 'dream-christmas-training-script.jpg', 1600),
    'vincom/dream-christmas-cover.webp': R(PORT / 'dream-christmas-cover.jpg', 1400),
    # Make.com: cắt sát vùng luồng (bỏ thanh công cụ), giữ độ phân giải gốc
    'vincom/mk-noi-dung.webp': C(MK / 'Vincom Retail_Luồng tạo nội dung.png', (300, 290, 1745, 580), 1445),
    'vincom/mk-sua-xoa.webp': C(MK / 'HO_Luồng sửa & xóa bài & thêm top comment.png', (370, 130, 1180, 735), 810),
    'vincom/mk-dang-bai.webp': C(MK / 'Final_ Vincom Retail_Luồng đăng bài cho khách thuê.png', (712, 30, 1100, 745), 388, (0, 0, 30, 60)),
}


def collapse(im, run=420, keep=140):
    g = im.convert('L'); w, h = g.size; px = g.load()
    flat = []
    for y in range(h):
        row = [px[x, y] for x in range(0, w, 8)]
        flat.append(max(row) - min(row) < 6)
    keepy, y = [], 0
    while y < h:
        if flat[y]:
            e = y
            while e < h and flat[e]: e += 1
            keepy += list(range(y, y + keep)) if e - y > run else list(range(y, e)); y = e
        else:
            keepy.append(y); y += 1
    if len(keepy) == h: return im
    out = Image.new(im.mode, (w, len(keepy)))
    # ghép theo dải liên tục cho nhanh
    s = 0
    for i in range(1, len(keepy) + 1):
        if i == len(keepy) or keepy[i] != keepy[i - 1] + 1:
            out.paste(im.crop((0, keepy[s], w, keepy[i - 1] + 1)), (0, s)); s = i
    return out


def make(kind, src, arg, w):
    im = Image.open(src).convert('RGB')
    if kind == 'C':
        im = im.crop(arg[0])
        if arg[1]: im.paste(im.getpixel((im.width - 6, im.height // 2)), arg[1])  # che mép thanh công cụ Make.com
    if kind == 'F': im = collapse(im)
    if kind == 'P':
        box, ratio, bg = arg; im = im.crop(box)
        H = round(im.width / ratio)
        if H < im.height:
            Wd = round(im.height * ratio); can = Image.new('RGB', (Wd, im.height), bg or im.getpixel((12, 40))); can.paste(im, ((Wd - im.width) // 2, 0))
        else:
            can = Image.new('RGB', (im.width, H), bg or im.getpixel((12, 40))); can.paste(im, (0, (H - im.height) // 3))
        im = can
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    return im


def main():
    only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else ''
    secs = {p: p.read_text(encoding='utf-8') for p in (ROOT / 'src' / 'sections').glob('*.html')}
    for out, (kind, src, arg, w) in SPEC.items():
        if only not in out: continue
        if not src.exists(): print(f'  bỏ qua {out}: thiếu {src.relative_to(ROOT)}'); continue
        im = make(kind, src, arg, w); dst = IMG / out; dst.parent.mkdir(parents=True, exist_ok=True)
        im.save(dst, 'WEBP', quality=86, method=6)
        pat = re.compile(r'(src="@img/' + re.escape(out) + r'"[^>]*?\bwidth=")\d+("[^>]*?\bheight=")\d+(")')
        for p, t in secs.items():
            t2 = pat.sub(lambda m: f'{m.group(1)}{im.width}{m.group(2)}{im.height}{m.group(3)}', t)
            if t2 != t: secs[p] = t2
        print(f'  {out:36} {im.width}×{im.height}  {dst.stat().st_size // 1024} KB')
    for p, t in secs.items():
        if p.read_text(encoding='utf-8') != t: p.write_text(t, encoding='utf-8')


if __name__ == '__main__':
    main()
