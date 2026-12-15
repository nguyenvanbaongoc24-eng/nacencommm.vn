import os
import numpy as np
from PIL import Image

def process_person(in_path, out_webp, max_dim=900):
    if not os.path.exists(in_path):
        in_path = out_webp
    img = Image.open(in_path).convert('RGBA')
    w, h = img.size
    if max(w, h) > max_dim:
        scale = max_dim / float(max(w, h))
        w = int(w * scale)
        h = int(h * scale)
        img = img.resize((w, h), Image.Resampling.LANCZOS)
    
    # Bake waist fade into alpha: bottom 18% fades from 0 to 1
    arr = np.array(img, dtype=np.float32)
    fade_height = int(h * 0.18)
    for y in range(h - fade_height, h):
        factor = (h - 1 - y) / float(fade_height)
        factor = np.clip(factor, 0.0, 1.0)
        # ease-out curve
        factor = factor * factor * (3.0 - 2.0 * factor)
        arr[y, :, 3] = arr[y, :, 3] * factor
    
    out_img = Image.fromarray(arr.astype(np.uint8), 'RGBA')
    out_img.save(out_webp, 'WEBP', quality=82, method=6)
    png_path = out_webp.replace('.webp', '.png')
    out_img.save(png_path, 'PNG', optimize=True)
    size_kb = os.path.getsize(out_webp) / 1024
    print(f"{out_webp}: {w}x{h}, {size_kb:.1f}KB")

process_person('public/images/people/person-leader-phone.png', 'public/images/people/person-leader-phone.webp', 880)
process_person('public/images/people/person-accountant-laptop.png', 'public/images/people/person-accountant-laptop.webp', 950)
process_person('public/images/people/person-it-engineer.png', 'public/images/people/person-it-engineer.webp', 880)
process_person('public/images/people/person-enterprise-cto.png', 'public/images/people/person-enterprise-cto.webp', 880)

# Process hero-office-blur
bg_path = 'public/images/hero/hero-office-blur.webp'
bg = Image.open(bg_path)
w, h = bg.size
if w > 1280:
    new_h = int(h * 1280 / w)
    bg = bg.resize((1280, new_h), Image.Resampling.LANCZOS)
bg.save(bg_path, 'WEBP', quality=75)
size_kb = os.path.getsize(bg_path) / 1024
print(f"hero-office-blur.webp: {bg.size[0]}x{bg.size[1]}, {size_kb:.1f}KB")
