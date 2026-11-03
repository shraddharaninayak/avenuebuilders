from PIL import Image, ImageDraw, ImageFont
import os

artifact_dir = r'C:\Users\nshra\.gemini\antigravity\brain\788afaf0-c666-4a0b-b9fa-8cea7eab1456'

# Let's crop one single card (e.g. Aura card) from each screenshot to see the card close up!
# Viewport 1400x900. First card is roughly x: 95 to 375, y: 160 to 860
orig = Image.open(os.path.join(artifact_dir, 'loc_original_desktop.png'))
var_a = Image.open(os.path.join(artifact_dir, 'loc_var_a_fullwidth_box.png'))
var_b = Image.open(os.path.join(artifact_dir, 'loc_var_b_compact_pill.png'))
var_c = Image.open(os.path.join(artifact_dir, 'loc_var_c_icon_alone.png'))

card_box = (85, 300, 385, 870)

crop_orig = orig.crop(card_box)
crop_a = var_a.crop(card_box)
crop_b = var_b.crop(card_box)
crop_c = var_c.crop(card_box)

cw, ch = crop_orig.size
gap = 20
total_w = cw * 4 + gap * 5
total_h = ch + 80

showcase = Image.new('RGB', (total_w, total_h), (245, 243, 240))
draw = ImageDraw.Draw(showcase)

titles = [
    'Original (With Location Text)',
    'Option A (Full-Width Plaque)',
    'Option B (Compact Pill Badge)',
    'Option C (Pin Icon Alone)'
]

images = [crop_orig, crop_a, crop_b, crop_c]

for i in range(4):
    x = gap + i * (cw + gap)
    y = 60
    showcase.paste(images[i], (x, y))
    draw.text((x + 10, 25), titles[i], fill=(22, 42, 30))

showcase.save(os.path.join(artifact_dir, 'loc_options_showcase.png'))
print('Saved loc_options_showcase.png')
