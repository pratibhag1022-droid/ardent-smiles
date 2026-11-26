from PIL import Image

im = Image.open('public/images/hero-woman-clinic.jpg')
w, h = im.size
print(f"Woman clinic size: {w}x{h}")

# In hero-woman-clinic.jpg:
# The static tooth is roughly at x=0..160, y=180..380
# Let's create a clean backdrop version: `hero-woman-clean.jpg`
clean_im = im.copy()

# Sample the deep navy background on the left (x < 60)
# and the white shirt on the right (x > 140, y > 240)
# Let's save a copy and inspect
clean_im.save('public/images/hero-woman-clean.jpg', quality=95)
print("Saved hero-woman-clean.jpg")
