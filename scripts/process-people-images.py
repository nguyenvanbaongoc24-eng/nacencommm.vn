import os
from PIL import Image
import rembg

os.makedirs('public/images/people', exist_ok=True)
design_dir = r'd:\NACENCOMM WEB 2026\Design'

people_targets = [
    {
        'file': 'smiley-man-with-tablet.jpg',
        'out_name': 'person-leader-hero',
        'max_h': 1000
    },
    {
        'file': 'smiling-portrait-young-businesswoman-standing-desk-against-white-wall.jpg',
        'out_name': 'person-accountant-hero',
        'max_h': 1000
    },
    {
        'file': 'portrait-smiling-young-asian-businessman-showing-laptop-with-white-screen-display.jpg',
        'out_name': 'person-enterprise-hero',
        'max_h': 1000
    },
    {
        'file': 'portrait-serious-asian-woman-with-digital-tablet-pointing-finger-right-showing-banner-company-adv.jpg',
        'out_name': 'person-sme-role',
        'max_h': 1000
    },
    {
        'file': 'office-girl-holding-white-blank-board.jpg',
        'out_name': 'person-consultant-form',
        'max_h': 1000
    }
]

for target in people_targets:
    src_path = os.path.join(design_dir, target['file'])
    if not os.path.exists(src_path):
        print(f"File not found: {src_path}")
        continue
    
    print(f"Processing {target['file']} -> {target['out_name']}...")
    im = Image.open(src_path).convert('RGB')
    
    # Scale proportionally
    w, h = im.size
    scale = target['max_h'] / float(h)
    new_w = int(w * scale)
    new_h = target['max_h']
    im_resized = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Background removal
    nobg = rembg.remove(im_resized)
    
    # Crop to transparent bounding box
    alpha = nobg.split()[3]
    bbox = alpha.getbbox()
    if bbox:
        nobg = nobg.crop(bbox)
        
    png_path = os.path.join('public/images/people', f"{target['out_name']}.png")
    webp_path = os.path.join('public/images/people', f"{target['out_name']}.webp")
    
    nobg.save(png_path, 'PNG')
    nobg.save(webp_path, 'WEBP', quality=85)
    print(f"Saved {png_path} and {webp_path} (size: {nobg.size})")

print("All people images processed!")
