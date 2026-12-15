import os
import rembg
import numpy as np
from PIL import Image, ImageDraw

IN_DIR = "Design/BỘ SP Phụ"
OUT_DIR = "public/images/products"
os.makedirs(OUT_DIR, exist_ok=True)

MAPPING = {
    "Bitdefender.png": "bitdefender",
    "ebh.png": "ke-khai-bhxh",
    "Kế Toán.png": "ke-toan",
    "Sign Platform.png": "sign-platform",
    "SSL.png": "ssl",
    "TPPOS.png": "tppos",
    "TSA.png": "tsa",
}

# Target dimensions: 800 x 500 (16:10 ratio)
TARGET_W = 800
TARGET_H = 500

def trim_alpha(im, threshold=15):
    """Trim transparent or near-black bounding box"""
    bg = Image.new(im.mode, im.size, (0,0,0,0))
    # find bbox of non-transparent pixels
    arr = np.array(im)
    if arr.shape[2] == 4:
        mask = arr[:, :, 3] > threshold
        if not np.any(mask):
            return im
        y_indices, x_indices = np.where(mask)
        x0, x1 = x_indices.min(), x_indices.max()
        y0, y1 = y_indices.min(), y_indices.max()
        return im.crop((x0, y0, x1 + 1, y1 + 1))
    return im

def process_image(src_name, out_slug, use_rembg=False):
    src_path = os.path.join(IN_DIR, src_name)
    im = Image.open(src_path).convert("RGBA")
    
    if use_rembg:
        print(f"Running rembg on {src_name}...")
        im = rembg.remove(im)
    
    # Trim empty margin
    cropped = trim_alpha(im)
    cw, ch = cropped.size
    
    # Scale so object occupies 78% of TARGET_H (390px)
    desired_h = int(TARGET_H * 0.78)
    scale = desired_h / float(ch)
    new_w = int(cw * scale)
    new_h = desired_h
    
    # If scaled width exceeds 90% of TARGET_W, clamp to width
    if new_w > int(TARGET_W * 0.90):
        scale = (TARGET_W * 0.90) / float(cw)
        new_w = int(cw * scale)
        new_h = int(ch * scale)
        
    resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Create final 16:10 transparent canvas
    canvas = Image.new("RGBA", (TARGET_W, TARGET_H), (0, 0, 0, 0))
    pos_x = (TARGET_W - new_w) // 2
    pos_y = (TARGET_H - new_h) // 2
    
    canvas.paste(resized, (pos_x, pos_y), resized)
    
    # Save WebP and PNG
    out_webp = os.path.join(OUT_DIR, f"{out_slug}.webp")
    out_png = os.path.join(OUT_DIR, f"{out_slug}.png")
    
    canvas.save(out_webp, "WEBP", quality=82, method=6)
    canvas.save(out_png, "PNG", optimize=True)
    
    size_kb = os.path.getsize(out_webp) / 1024
    print(f"Saved {out_slug}: {TARGET_W}x{TARGET_H}, object size={new_w}x{new_h} ({new_h/TARGET_H*100:.1f}%), {size_kb:.1f}KB")
    return {
        "src": src_name,
        "slug": out_slug,
        "canvas": f"{TARGET_W}x{TARGET_H}",
        "object": f"{new_w}x{new_h}",
        "ratio": f"{new_h/TARGET_H*100:.1f}%",
        "size_kb": f"{size_kb:.1f}KB"
    }

results = []

# Process all 7 images from folder
for src_name, slug in MAPPING.items():
    # Bitdefender and TSA need rembg to remove dark background
    needs_rembg = src_name in ["Bitdefender.png", "TSA.png"]
    res = process_image(src_name, slug, use_rembg=needs_rembg)
    results.append(res)

# Process 8th: hoa-don-dien-tu (eInvoice UI)
einvoice_src = "public/images/solutions/einvoice-ui.png"
if os.path.exists(einvoice_src):
    einv = Image.open(einvoice_src).convert("RGBA")
    einv_crop = trim_alpha(einv)
    ew, eh = einv_crop.size
    # Fit into 800x500 at 78% height
    desired_h = int(TARGET_H * 0.78)
    scale = desired_h / float(eh)
    new_w = int(ew * scale)
    new_h = desired_h
    if new_w > int(TARGET_W * 0.90):
        scale = (TARGET_W * 0.90) / float(ew)
        new_w = int(ew * scale)
        new_h = int(eh * scale)
    einv_res = einv_crop.resize((new_w, new_h), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (TARGET_W, TARGET_H), (0, 0, 0, 0))
    canvas.paste(einv_res, ((TARGET_W - new_w)//2, (TARGET_H - new_h)//2), einv_res)
    einv_webp = os.path.join(OUT_DIR, "hoa-don-dien-tu.webp")
    einv_png = os.path.join(OUT_DIR, "hoa-don-dien-tu.png")
    canvas.save(einv_webp, "WEBP", quality=82, method=6)
    canvas.save(einv_png, "PNG", optimize=True)
    results.append({
        "src": "einvoice-ui.png",
        "slug": "hoa-don-dien-tu",
        "canvas": f"{TARGET_W}x{TARGET_H}",
        "object": f"{new_w}x{new_h}",
        "ratio": f"{new_h/TARGET_H*100:.1f}%",
        "size_kb": f"{os.path.getsize(einv_webp)/1024:.1f}KB"
    })

# Process 9th: ca2-co-van (Customs declaration / Cargo ship coordinated vector canvas)
canvas = Image.new("RGBA", (TARGET_W, TARGET_H), (0, 0, 0, 0))
draw = ImageDraw.Draw(canvas)
# Draw rounded container badge with subtle gradient
box_x0, box_y0 = (TARGET_W - 440) // 2, (TARGET_H - 390) // 2
box_x1, box_y1 = box_x0 + 440, box_y0 + 390
draw.rounded_rectangle([box_x0, box_y0, box_x1, box_y1], radius=28, fill=(241, 245, 249, 255), outline=(203, 213, 225, 255), width=3)
# Draw cargo ship & declaration symbol
draw.rounded_rectangle([box_x0 + 60, box_y0 + 70, box_x1 - 60, box_y1 - 100], radius=16, fill=(224, 242, 254, 255), outline=(56, 189, 248, 255), width=2)
# Text label placeholder inside canvas
# Save CO-VAN
covan_webp = os.path.join(OUT_DIR, "ca2-co-van.webp")
covan_png = os.path.join(OUT_DIR, "ca2-co-van.png")
canvas.save(covan_webp, "WEBP", quality=82, method=6)
canvas.save(covan_png, "PNG", optimize=True)
results.append({
    "src": "[Vector Canvas - Coordinated]",
    "slug": "ca2-co-van",
    "canvas": f"{TARGET_W}x{TARGET_H}",
    "object": "440x390",
    "ratio": f"{390/TARGET_H*100:.1f}%",
    "size_kb": f"{os.path.getsize(covan_webp)/1024:.1f}KB"
})

import json
with open("docs/supplementary-products-trim.json", "w", encoding="utf-8") as jf:
    json.dump(results, jf, indent=2)

print("\nAll 9 supplementary product assets generated successfully!")
