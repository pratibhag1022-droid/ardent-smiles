from PIL import Image

im = Image.open(r'C:\Users\gopal\.gemini\antigravity\brain\f1919e02-361f-407d-8433-b51ad5048848\.user_uploaded\media_1795601877580_fc253703.jpg')
w, h = im.size
print(f"Image: {w}x{h}")

# Save the original image as a reference asset
im.save('public/images/hero-modern-ref.jpg', quality=95)
print("Saved hero-modern-ref.jpg")
