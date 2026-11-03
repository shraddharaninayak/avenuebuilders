import os
import re

base_dir = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\AvenueBuilders"

css_replacement = """/* Location Plaque with Location Pin Icon */
.projects-page .delivered-loc {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.67rem !important;
  color: #4a443b !important;
  letter-spacing: 0.4px !important;
  margin: auto 0 13px 0 !important;
  padding: 6px 12px !important;
  background: #f2ede4 !important;
  border: 1px solid rgba(197, 168, 128, 0.45) !important;
  border-radius: 2px !important;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  line-height: 1.3;
}

.projects-page .delivered-loc::before {
  content: '';
  display: inline-block;
  width: 9px;
  height: 12px;
  flex-shrink: 0;
  vertical-align: -1px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23162a1e'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'/%3E%3C/svg%3E");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}"""

# Update CSS files
for css_rel in ['styles.css', 'styles/styles.css']:
    css_path = os.path.join(base_dir, css_rel)
    if os.path.exists(css_path):
        with open(css_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Regex to match .projects-page .delivered-loc block down to Action Buttons
        pattern = re.compile(
            r'/\* Location Plaque with Location Pin Icon \*/\s*\.projects-page\s+\.delivered-loc\s*\{[^}]+\}.*?(?=/\* Action Buttons \*/)',
            re.DOTALL
        )
        if pattern.search(content):
            new_content = pattern.sub(css_replacement + "\n\n", content)
            with open(css_path, 'w', encoding='utf-8', newline='\r\n') as f:
                f.write(new_content)
            print(f"Updated {css_rel}")
        else:
            print(f"Pattern not found in {css_rel}")

# Update projects.html
projects_path = os.path.join(base_dir, 'projects.html')
with open(projects_path, 'r', encoding='utf-8') as f:
    p_html = f.read()

# Define project cards and their exact location strings
projects_locations = [
    ('id="aura"', 'Govind Nagar, Nashik'),
    ('id="bliss"', 'Govind Nagar, Nashik'),
    ('id="flora"', 'Old Gangapur Naka, Nashik'),
    ('id="commercial"', 'Govind Nagar, Nashik'),
    ('id="nx"', 'Plot 19 &amp; 20, Chowk #3, Govind Nagar, Nashik'),
    ('id="grandeur"', 'Beside Jogging Track, Karmayogi Nagar, Nashik'),
    ('id="casa"', 'Opp. Karandikar Hospital, Govind Nagar, Nashik'),
    ('id="one"', 'Behind Ganapati Temple, Govind Nagar, Nashik'),
    ('id="urbania"', 'Tidke Colony Rd, Parijat Nagar, Nashik'),
    ('id="milestone"', 'Karmayogi Nagar, Nashik'),
    ('id="classico"', 'Karmayogi Nagar, R.D. Circle, Nashik'),
    ('id="aaryana"', 'R.D. Circle, Karmayogi Nagar, Nashik'),
    ('id="viraj"', 'Opp. Bali Mandir, Panchavati Annex, Nashik'),
    ('id="pathardi-vadner-nx"', 'Pathardi - Vadner Road, Nashik'),
    ('id="indira-nagar-nx"', 'Indira Nagar Annex, Nashik'),
    ('id="pathardi-vadner-nx-2"', 'Pathardi - Vadner Road, Nashik'),
]

for card_id, loc_text in projects_locations:
    # Pattern to find article with card_id and replace its delivered-loc paragraph
    card_pattern = re.compile(
        rf'({re.escape(card_id)}.*?)<p class="delivered-loc"[^>]*>.*?</p>',
        re.DOTALL
    )
    if card_pattern.search(p_html):
        p_html = card_pattern.sub(rf'\1<p class="delivered-loc">{loc_text}</p>', p_html, count=1)
        print(f"Updated {card_id} -> {loc_text}")
    else:
        print(f"Warning: could not find card {card_id}")

with open(projects_path, 'w', encoding='utf-8', newline='\r\n') as f:
    f.write(p_html)
print("Updated projects.html successfully")

# Update pages/projects.html
pages_projects_path = os.path.join(base_dir, 'pages', 'projects.html')
if os.path.exists(pages_projects_path):
    with open(pages_projects_path, 'r', encoding='utf-8') as f:
        pp_html = f.read()
    
    # Specific cards in pages/projects.html:
    # NX: Plot 19 & 20, Chowk #3, Govind Nagar, Nashik
    # Grandeur: Beside Jogging Track, Karmayogi Nagar, Nashik
    # Casa: Opp. Karandikar Hospital, Govind Nagar, Nashik
    # One: Behind Ganapati Temple, Govind Nagar, Nashik
    # Commercial: Chowk No. 1, Behind Prakash Petrol Pump, Govind Nagar, Nashik
    pages_replacements = [
        ('The Avenue NX', 'Plot 19 &amp; 20, Chowk #3, Govind Nagar, Nashik'),
        ('The Avenue Grandeur', 'Beside Jogging Track, Karmayogi Nagar, Nashik'),
        ('The Avenue Casa', 'Opp. Karandikar Hospital, Govind Nagar, Nashik'),
        ('The Avenue One', 'Behind Ganapati Temple, Govind Nagar, Nashik'),
        ('The Avenue Commercial', 'Chowk No. 1, Behind Prakash Petrol Pump, Govind Nagar, Nashik'),
    ]
    for title, loc_text in pages_replacements:
        pat = re.compile(rf'({re.escape(title)}.*?)(<p class="delivered-loc"[^>]*>.*?</p>)', re.DOTALL)
        if pat.search(pp_html):
            pp_html = pat.sub(rf'\1<p class="delivered-loc">{loc_text}</p>', pp_html, count=1)
            print(f"pages/projects.html: Updated {title} -> {loc_text}")
        else:
            print(f"pages/projects.html: Warning: could not find {title}")
    
    with open(pages_projects_path, 'w', encoding='utf-8', newline='\r\n') as f:
        f.write(pp_html)
    print("Updated pages/projects.html successfully")
