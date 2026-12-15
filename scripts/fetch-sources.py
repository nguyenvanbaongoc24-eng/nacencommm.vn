import urllib.request
import re
import os

urls = [
    ('sign-platform', 'https://nacencomm.vn/product/nen-tang-ky-so'),
    ('tsa', 'https://nacencomm.vn/product/dich-vu-dau-thoi-gian'),
    ('ssl', 'https://nacencomm.vn/product/chu-ky-so-cho-website'),
    ('hoa-don-dien-tu', 'https://nacencomm.vn/product/hoa-don-dien-tu'),
    ('ke-toan', 'https://nacencomm.vn/product/phan-mem-ke-toan'),
    ('ke-khai-bhxh', 'https://nacencomm.vn/product/ke-khai-bao-hiem-xa-hoi'),
    ('ca2-co-van', 'https://nacencomm.vn/product/ca2-co-van'),
    ('bitdefender', 'https://nacencomm.vn/news/bitdefender-bao-mat-uu-dai-nacencomm'),
    ('tppos', 'https://nacencomm.vn/news/nacencomm-tppos-giai-phap-quan-ly-ban-hang-cho-nha-hang-quan-an'),
]

hdr = {'User-Agent': 'Mozilla/5.0'}
os.makedirs('research/sources', exist_ok=True)

for key, url in urls:
    try:
        req = urllib.request.Request(url, headers=hdr)
        with urllib.request.urlopen(req, timeout=12) as resp:
            html = resp.read().decode('utf-8')
            title_m = re.search(r'<title>(.*?)</title>', html, re.I)
            desc_m = re.search(r'<meta[^>]*name=[\'"]description[\'"][^>]*content=[\'"](.*?)[\'"]', html, re.I)
            title = title_m.group(1).strip() if title_m else 'No title'
            desc = desc_m.group(1).strip() if desc_m else 'No desc'
            
            # extract text
            text = re.sub(r'<script.*?</script>', ' ', html, flags=re.DOTALL | re.I)
            text = re.sub(r'<style.*?</style>', ' ', text, flags=re.DOTALL | re.I)
            text = re.sub(r'<[^>]+>', ' ', text)
            text = re.sub(r'\s+', ' ', text).strip()
            
            with open(f'research/sources/{key}.txt', 'w', encoding='utf-8') as sf:
                sf.write(f'URL: {url}\nTITLE: {title}\nDESC: {desc}\nTEXT:\n{text[:3500]}')
            print(f'OK: {key:16s} | {title[:40]}')
    except Exception as e:
        print(f'ERR: {key:16s} | {e}')
