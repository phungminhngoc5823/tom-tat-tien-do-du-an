"""Kiểm tra tương phản WCAG cho 3 hướng nhận diện L4. Dùng: python3 contrast.py l4_tokens.json"""
import json, sys
def lum(h):
    h=h.lstrip('#'); r,g,b=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    f=lambda c: c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
    return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)
def ratio(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True); return (la+0.05)/(lb+0.05)
T=json.load(open(sys.argv[1],encoding='utf-8'))
fails=0
print('| Hướng | Cặp màu | Tỉ lệ | Ngưỡng | Kết quả |\n|---|---|---|---|---|')
for k,d in T.items():
    pairs=[('ink-900 / nền',d['ink900'],d['bg'],4.5),('ink-800 / nền',d['ink800'],d['bg'],4.5),
           ('ink-600 / nền',d['ink600'],d['bg'],4.5),('ink-600 / nền phụ',d['ink600'],d['alt'],4.5),
           ('chữ nút / accent',d['on_accent'],d['accent'],4.5),('chữ nút / accent hover',d['on_accent'],d['accent_hover'],4.5),
           ('link / nền',d['link'],d['bg'],4.5),('viền focus accent / nền (3:1)',d['accent'],d['bg'],3.0),('link / nền phụ',d['link'],d['alt'],4.5)]
    for n,f in d['fam'].items():
        pairs+= [(f'{n} text / {n}-50',f['text'],f['c50'],4.5),(f'{n} text / trắng',f['text'],'#FFFFFF',4.5),
                 (f'ink-900 / {n}-50',d['ink900'],f['c50'],4.5),(f'{n} mid / trắng (trang trí)',f['mid'],'#FFFFFF',1.0)]
    for name,a,b,th in pairs:
        r=ratio(a,b); ok=r>=th; fails+= (not ok)
        res='Đạt' if ok else 'KHÔNG ĐẠT'
        if th==1.0: res='Không áp dụng (trang trí)'
        print(f'| {k} | {name} | {r:.2f}:1 | {th if th>1 else "—"} | {res} |')
print(f'\nSố cặp không đạt: {fails}')
