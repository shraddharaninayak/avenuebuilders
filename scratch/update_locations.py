import os
import re

base_dir = r"d:\INTERNSHIPS\SOCIAL MEDIA MANANGMENT[SKILLNEX]\WEBSITES\AvenueBuilders"

css_replacement = """/* Location Plaque with Location Pin Icon */
.projects-page .delivered-loc {
  font-family: 'Plus Jakarta Sans', sans-serif;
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
  min-height: 27px;
  line-height: 1;
}

.projects-page .delivered-loc-pin,
.projects-page .delivered-loc .delivered-loc-pin,
.projects-page .delivered-loc .loc-pin {
  display: inline-block;
  width: 10px;
  height: 13px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23162a1e'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'/%3E%3C/svg%3E");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  margin: 0;
  vertical-align: middle;
}

.projects-page .delivered-loc strong {
  display: inline-flex;
  align-items: center;
  margin: 0;
}

.projects-page .delivered-loc strong::before {
  content: '';
  display: inline-block;
  width: 10px;
  height: 13px;
  margin: 0;
  vertical-align: middle;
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
        
        # Regex to match .projects-page .delivered-loc block through strong::before block
        pattern = re.compile(
            r'/\* Location Plaque with Location Pin Icon \*/\s*\.projects-page\s+\.delivered-loc\s*\{[^}]+\}\s*'
            r'\.projects-page\s+\.delivered-loc\s+strong\s*\{[^}]+\}\s*'
            r'\.projects-page\s+\.delivered-loc\s+strong::before\s*\{[^}]+\}',
            re.MULTILINE
        )
        if pattern.search(content):
            new_content = pattern.sub(css_replacement, content)
            with open(css_path, 'w', encoding='utf-8', newline='\r\n') as f:
                f.write(new_content)
            print(f"Updated {css_rel}")
        else:
            print(f"Pattern not found in {css_rel}")

# Update HTML files
html_pattern = re.compile(r'<p\s+class="delivered-loc"><strong>Location:</strong>[^<]*</p>', re.IGNORECASE)

for html_rel in ['projects.html', 'pages/projects.html']:
    html_path = os.path.join(base_dir, html_rel)
    if os.path.exists(html_path):
        with open(html_path, 'r', encoding='utf-8') as f:
            html = f.read()
        matches = html_pattern.findall(html)
        print(f"{html_rel}: found {len(matches)} matches")
        new_html = html_pattern.sub('<p class="delivered-loc" aria-label="Location"><span class="delivered-loc-pin" aria-hidden="true"></span></p>', html)
        with open(html_path, 'w', encoding='utf-8', newline='\r\n') as f:
            f.write(new_html)
        print(f"Updated {html_rel}")
