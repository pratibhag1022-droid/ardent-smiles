import os
import re

components = ['Hero.jsx', 'About.jsx', 'Dentist.jsx', 'Gallery.jsx', 'Testimonials.jsx', 'FAQs.jsx', 'Blogs.jsx', 'Contact.jsx', 'Footer.jsx']

for c in components:
    p = os.path.join('components', c)
    if os.path.exists(p):
        text = open(p, encoding='utf-8').read()
        matches = re.findall(r'<(?:section|footer)[^>]+className=["\']([^"\']+)', text)
        for m in matches:
            print(f"{c:16}: {m}")
        # check inner container max-w and padding
        inner = re.findall(r'className=["\']([^"\']*(?:max-w-[^"\']+|mx-auto[^"\']*))["\']', text)
        if inner:
            print(f"   inner: {inner[0][:80]}")
