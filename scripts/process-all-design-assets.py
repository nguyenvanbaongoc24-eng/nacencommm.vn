import os
import rembg
from PIL import Image, ImageChops
import numpy as np

os.makedirs('public/images/people', exist_ok=True)
os.makedirs('public/images/solutions', exist_ok=True)
os.makedirs('public/images/steps', exist_ok=True)

def crop_transparent(img, padding=10):
    arr = np.array(img)
    alpha = arr[:, :, 3]
    coords = np.argwhere(alpha > 15)
    if len(coords) == 0:
        return img
    y0, x0 = coords.min(axis=0)
    y1, x1 = coords.max(axis=0)
    w, h = img.size
    x0 = max(0, x0 - padding)
    y0 = max(0, y0 - padding)
    x1 = min(w, x1 + padding)
    y1 = min(h, y1 + padding)
    return img.crop((x0, y0, x1, y1))

print("=== 1. Processing Pre-cut Transparent PNGs ===")
pre_cut_files = [
    ('aa62a103-4017-4c74-9b00-081633125e82.png', 'person-leader-phone'),
    ('b9160d57-a056-4bb1-ae94-043e4a44e29d.png', 'person-accountant-laptop'),
    ('07abaa96-52ec-4c15-ad96-92db964f2010.png', 'team-three-people'),
    ('33136a35-8a9d-41b3-a73e-0a76ba9966b6.png', 'person-consultant-headset')
]

for src_name, out_name in pre_cut_files:
    src_path = os.path.join('Design', src_name)
    im = Image.open(src_path).convert('RGBA')
    cropped = crop_transparent(im)
    png_path = f'public/images/people/{out_name}.png'
    webp_path = f'public/images/people/{out_name}.webp'
    cropped.save(png_path, 'PNG')
    cropped.save(webp_path, 'WEBP', quality=85)
    print(f"Saved {out_name}: {cropped.size} -> {webp_path}")

print("\n=== 2. Processing usb-clean with rembg ===")
usb_src = 'Design/5a8b58d5-fe79-4bc4-991f-0c65b9e3eaef.jpg'
usb_img = Image.open(usb_src).convert('RGB')
usb_nobg = rembg.remove(usb_img)
usb_cropped = crop_transparent(usb_nobg, padding=20)

# Standardize to 2:1 ratio (1200 x 600) with object ~50% height
target_w, target_h = 1200, 600
usb_norm = Image.new('RGBA', (target_w, target_h), (0, 0, 0, 0))
# scale so height is around 300px (50% of 600)
scale = 320.0 / usb_cropped.height
new_w = int(usb_cropped.width * scale)
new_h = int(usb_cropped.height * scale)
usb_resized = usb_cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
px = (target_w - new_w) // 2
py = (target_h - new_h) // 2
usb_norm.paste(usb_resized, (px, py), usb_resized)
usb_norm.save('public/images/solutions/usb-clean.png', 'PNG')
usb_norm.save('public/images/solutions/usb-clean.webp', 'WEBP', quality=85)
print(f"Saved usb-clean (2:1 ratio): {usb_norm.size}")

print("\n=== 3. Processing ui-remote-signing-form ===")
form_src = 'Design/a0fadda2-3182-4936-925b-a76033b7fff0.jpg'
form_img = Image.open(form_src)
form_img.save('public/images/solutions/ui-remote-signing-form.png', 'PNG')
form_img.save('public/images/solutions/ui-remote-signing-form.webp', 'WEBP', quality=85)
print(f"Saved ui-remote-signing-form: {form_img.size}")

print("\n=== 4. Processing smiley-man-with-tablet (HSM / Male IT engineer) ===")
man_src = 'Design/smiley-man-with-tablet.jpg'
man_img = Image.open(man_src).convert('RGB')
man_nobg = rembg.remove(man_img)
man_cropped = crop_transparent(man_nobg)
man_cropped.save('public/images/people/person-it-engineer.png', 'PNG')
man_cropped.save('public/images/people/person-it-engineer.webp', 'WEBP', quality=85)
print(f"Saved person-it-engineer: {man_cropped.size}")

print("\n=== 5. Processing smiling-portrait-young-businesswoman (Accountant Role) ===")
biz_src = 'Design/smiling-portrait-young-businesswoman-standing-desk-against-white-wall.jpg'
biz_img = Image.open(biz_src).convert('RGB')
biz_nobg = rembg.remove(biz_img)
biz_cropped = crop_transparent(biz_nobg)
biz_cropped.save('public/images/people/person-accountant-role.png', 'PNG')
biz_cropped.save('public/images/people/person-accountant-role.webp', 'WEBP', quality=85)
print(f"Saved person-accountant-role: {biz_cropped.size}")

print("\n=== 6. Processing 3 Registration Steps to 16:9 ratio ===")
step_files = [
    ('step-01-kyc-verify.png', 'step-01-kyc-verify'),
    ('step-02-contract-issue.png', 'step-02-contract-issue'),
    ('step-03-token-package.png', 'step-03-token-package')
]

for src_name, out_name in step_files:
    im = Image.open(os.path.join('Design', src_name)).convert('RGBA')
    # Standardize to 16:9 ratio (1200 x 675)
    sw, sh = 1200, 675
    step_canvas = Image.new('RGBA', (sw, sh), (0, 0, 0, 0))
    # fit image inside canvas centered
    fit_scale = min(sw / im.width, sh / im.height)
    fw, fh = int(im.width * fit_scale), int(im.height * fit_scale)
    im_resized = im.resize((fw, fh), Image.Resampling.LANCZOS)
    px = (sw - fw) // 2
    py = (sh - fh) // 2
    step_canvas.paste(im_resized, (px, py), im_resized)
    step_canvas.save(f'public/images/steps/{out_name}.png', 'PNG')
    step_canvas.save(f'public/images/steps/{out_name}.webp', 'WEBP', quality=85)
    print(f"Saved 16:9 step {out_name}: {step_canvas.size}")

print("\nAll assets processed successfully!")
