from PIL import Image
import os

artifact_dir = r'C:\Users\nshra\.gemini\antigravity\brain\788afaf0-c666-4a0b-b9fa-8cea7eab1456'

files = [
    'loc_original_desktop.png',
    'loc_var_a_fullwidth_box.png',
    'loc_var_b_compact_pill.png',
    'loc_var_c_icon_alone.png'
]

for name in files:
    path = os.path.join(artifact_dir, name)
    if os.path.exists(path):
        img = Image.open(path)
        # Crop to the cards region
        # Viewport is 1400x900
        # Let's crop x: 100 to 1300, y: 350 to 850
        w, h = img.size
        print(f'{name} size: {w}x{h}')
        cropped = img.crop((80, 400, 1320, 860))
        crop_name = 'crop_' + name
        cropped.save(os.path.join(artifact_dir, crop_name))
        print(f'Saved {crop_name}')
