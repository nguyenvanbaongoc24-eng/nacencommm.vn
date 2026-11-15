import os
import base64
from PIL import Image
import numpy as np

# Load LOGO.jpg
im = Image.open('LOGO.jpg').convert('RGB')
w, h = im.size
arr = np.array(im).astype(np.float32)

# Bounding box of content: left=29, top=51, right=3456, bottom=655
pad_x = 10
pad_y = 10
x0 = max(0, 29 - pad_x)
y0 = max(0, 51 - pad_y)
x1 = min(w, 3456 + pad_x)
y1 = min(h, 655 + pad_y)

cropped = arr[y0:y1, x0:x1]
ch, cw, _ = cropped.shape

# True alpha extraction against pure white
# Background is (255, 255, 255)
alpha = 1.0 - (cropped[:, :, 0] / 255.0)
alpha = np.clip((alpha - 0.02) / (0.98 - 0.02), 0.0, 1.0)

out_color = np.zeros((ch, cw, 4), dtype=np.uint8)
a_safe = np.maximum(alpha, 0.05)
for c in range(3):
    fg = (cropped[:, :, c] - 255.0 * (1.0 - a_safe)) / a_safe
    out_color[:, :, c] = np.clip(fg, 0, 255).astype(np.uint8)

out_color[:, :, 3] = (alpha * 255.0).astype(np.uint8)

# Save high-res color logo (symbol blue + text dark)
img_color = Image.fromarray(out_color, 'RGBA')
img_color.save('public/brand/nacencomm-logo.png', 'PNG')
img_color.save('public/brand/nacencomm-logo.webp', 'WEBP', quality=95)

# Save white-text version (symbol bright blue #3B7BFF + text white) for navy background
split_x = 650 - x0
out_white_text = np.copy(out_color)
# Convert text to white
out_white_text[:, split_x:, 0:3] = 255

# Brighten the blue symbol for navy background: target #3B7BFF (59, 123, 255)
sym_mask = (alpha > 0.1)
sym_mask[:, split_x:] = False
# Scale blue symbol colors towards #3B7BFF
# Original blue is around [8, 77, 230], target is [59, 123, 255]
for y in range(ch):
    for x in range(split_x):
        if sym_mask[y, x]:
            a_val = out_white_text[y, x, 3] / 255.0
            if a_val > 0.05:
                # Interpolate to vibrant blue #3B7BFF
                orig_b = out_white_text[y, x, 2]
                out_white_text[y, x, 0] = int(min(255, out_white_text[y, x, 0] * 1.5 + 40))
                out_white_text[y, x, 1] = int(min(255, out_white_text[y, x, 1] * 1.3 + 30))
                out_white_text[y, x, 2] = 255

img_white_text = Image.fromarray(out_white_text, 'RGBA')
img_white_text.save('public/brand/nacencomm-logo-white.png', 'PNG')
img_white_text.save('public/brand/nacencomm-logo-white.webp', 'WEBP', quality=95)

# Also create favicon and app icon
icon_symbol = out_color[:, :split_x]
# Crop symbol tightly
sym_alpha = icon_symbol[:, :, 3]
s_coords = np.argwhere(sym_alpha > 20)
s_y0, s_x0 = s_coords.min(axis=0)
s_y1, s_x1 = s_coords.max(axis=0)
symbol_cropped = icon_symbol[s_y0:s_y1+1, s_x0:s_x1+1]
img_symbol = Image.fromarray(symbol_cropped, 'RGBA')

# Make square icon with safe padding
s_max = max(img_symbol.size)
pad = int(s_max * 0.15)
square_size = s_max + pad * 2
square_icon = Image.new('RGBA', (square_size, square_size), (0, 0, 0, 0))
paste_x = (square_size - img_symbol.width) // 2
paste_y = (square_size - img_symbol.height) // 2
square_icon.paste(img_symbol, (paste_x, paste_y), img_symbol)
square_icon.resize((512, 512), Image.Resampling.LANCZOS).save('public/brand/nacencomm-symbol.png', 'PNG')
square_icon.resize((512, 512), Image.Resampling.LANCZOS).save('public/brand/nacencomm-symbol.webp', 'WEBP', quality=95)
square_icon.resize((64, 64), Image.Resampling.LANCZOS).save('app/icon.png', 'PNG')
square_icon.resize((32, 32), Image.Resampling.LANCZOS).save('public/favicon.ico')

# Generate SVGs
with open('public/brand/nacencomm-logo.png', 'rb') as f:
    b64_color = base64.b64encode(f.read()).decode('utf-8')

with open('public/brand/nacencomm-logo-white.png', 'rb') as f:
    b64_white = base64.b64encode(f.read()).decode('utf-8')

square_icon.resize((64, 64), Image.Resampling.LANCZOS).save('public/brand/symbol-icon.png')
with open('public/brand/symbol-icon.png', 'rb') as f:
    b64_icon = base64.b64encode(f.read()).decode('utf-8')

with open('app/icon.svg', 'w', encoding='utf-8') as f:
    f.write(f'''<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <image href="data:image/png;base64,{b64_icon}" width="32" height="32" />
</svg>''')

svg_color = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {cw} {ch}" width="{cw}" height="{ch}">
  <image href="data:image/png;base64,{b64_color}" width="{cw}" height="{ch}" />
</svg>'''

svg_white = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {cw} {ch}" width="{cw}" height="{ch}">
  <image href="data:image/png;base64,{b64_white}" width="{cw}" height="{ch}" />
</svg>'''

with open('public/brand/nacencomm-logo.svg', 'w', encoding='utf-8') as f:
    f.write(svg_color)

with open('public/brand/nacencomm-logo-white.svg', 'w', encoding='utf-8') as f:
    f.write(svg_white)

print(f'Done! Logo dimensions: {cw} x {ch}')
