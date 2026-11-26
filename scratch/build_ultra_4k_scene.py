import cv2
import numpy as np
from PIL import Image

src_banner = r'C:\Users\gopal\.gemini\antigravity\brain\f1919e02-361f-407d-8433-b51ad5048848\dental_tooth_hero_banner_1795715207195.jpg'
print(f"Loading native 3D render from {src_banner}...")
img = cv2.imread(src_banner)
h, w, c = img.shape
print(f"Native source dimensions: {w}x{h}")

# Target 4K dimensions (16:9 widescreen standard: 3840 x 2160)
TARGET_W = 3840
TARGET_H = 2160

print(f"Upscaling to 4K Ultra-HD ({TARGET_W}x{TARGET_H}) via Lanczos-4 sinc interpolation...")
upscaled = cv2.resize(img, (TARGET_W, TARGET_H), interpolation=cv2.INTER_LANCZOS4)

# LAB space processing for maximum clarity, contrast, and color vibrance
print("Enhancing contrast, lighting, and fine architectural details...")
lab = cv2.cvtColor(upscaled, cv2.COLOR_BGR2LAB)
l, a, b = cv2.split(lab)

# 1. CLAHE on luminance for dynamic range & deep shadows
clahe = cv2.createCLAHE(clipLimit=1.75, tileGridSize=(20, 20))
l_clahe = clahe.apply(l)
l_contrast = cv2.addWeighted(l, 0.40, l_clahe, 0.60, 0)

# 2. Multi-frequency unsharp masking for razor-sharp 4K edges
# Fine detail (surgical lamp, plant leaves, digital monitors, ribbon borders)
fine_blur = cv2.GaussianBlur(l_contrast, (0, 0), sigmaX=1.6, sigmaY=1.6)
fine_highpass = cv2.subtract(l_contrast, fine_blur)

# Medium structure (3D volume, tooth crown cusps, stepped platform stairs)
med_blur = cv2.GaussianBlur(l_contrast, (0, 0), sigmaX=4.2, sigmaY=4.2)
med_highpass = cv2.subtract(l_contrast, med_blur)

l_sharp = cv2.addWeighted(l_contrast, 1.0, fine_highpass, 0.75, 0)
l_sharp = cv2.addWeighted(l_sharp, 1.0, med_highpass, 0.35, 0)

# 3. Boost golden ribbons & cyan-blue floor rings in b channel
print("Boosting vibrant gold ribbons and royal blue lighting...")
b_float = b.astype(np.float32)

# Gold/Yellow: high b
gold_mask = (b > 136) & (l > 55)
b_float[gold_mask] = np.clip(b_float[gold_mask] * 1.18 + 4, 0, 255)

# Cyan/Blue: low b
blue_mask = (b < 118) & (l > 30)
b_float[blue_mask] = np.clip(b_float[blue_mask] * 0.88 - 5, 0, 255)

b_enhanced = np.uint8(b_float)

# Merge enhanced channels
enhanced_lab = cv2.merge([l_sharp, a, b_enhanced])
enhanced_bgr = cv2.cvtColor(enhanced_lab, cv2.COLOR_LAB2BGR)

# 4. Glossy ceramic enamel smoothing on white tooth shell
print("Refining glossy porcelain ceramic finish...")
bilateral = cv2.bilateralFilter(enhanced_bgr, d=7, sigmaColor=35, sigmaSpace=35)
l_norm = l_sharp.astype(float)
white_mask = (l_norm > 200) & (b > 115) & (b < 140) & (a > 120) & (a < 136)
white_mask_smooth = cv2.GaussianBlur(white_mask.astype(np.float32), (11, 11), 0)

final_bgr = (bilateral * white_mask_smooth[:, :, None] + enhanced_bgr * (1.0 - white_mask_smooth[:, :, None])).astype(np.uint8)

# 5. Seamless left background gradient matching #031127
print("Refining smooth left-side background gradient...")
left_part = final_bgr[:, :1700]
left_smooth = cv2.GaussianBlur(left_part, (31, 31), 0)

# Transition blend from x=1350 to x=1700
trans_mask = np.ones((TARGET_H, 1700), dtype=np.float32)
trans_mask[:, 1350:1700] = np.linspace(1, 0, 350)[None, :]
final_bgr[:, :1700] = (left_smooth * trans_mask[:, :, None] + left_part * (1.0 - trans_mask[:, :, None])).astype(np.uint8)

# 6. Save final 4K Desktop Scene (3840 x 2160)
out_scene_path = 'public/images/ardent-hero-3d-scene.jpg'
print(f"Saving 4K desktop scene to {out_scene_path}...")
final_rgb = cv2.cvtColor(final_bgr, cv2.COLOR_BGR2RGB)
pil_scene = Image.fromarray(final_rgb)
pil_scene.save(out_scene_path, format='JPEG', quality=98, subsampling=0)
print(f"Successfully saved 4K scene! Resolution: {pil_scene.size}")

# 7. Extract high-definition mobile 3D tooth visual (hero-tooth-3d-mobile.png)
print("Extracting 4K mobile 3D tooth visual...")
# Crop the tooth and platform region:
crop_x1 = int(TARGET_W * 0.42)
crop_x2 = TARGET_W
crop_y1 = 0
crop_y2 = TARGET_H

mob_crop = final_bgr[crop_y1:crop_y2, crop_x1:crop_x2]
mob_h, mob_w, _ = mob_crop.shape

# Convert to RGBA with feathering
mob_rgba = cv2.cvtColor(mob_crop, cv2.COLOR_BGR2BGRA)

# Smooth radial falloff to zero alpha outside the platform/ribbons
center_y = mob_h * 0.52
center_x = mob_w * 0.50
y_idx, x_idx = np.indices((mob_h, mob_w))
norm_y = (y_idx - center_y) / (mob_h * 0.48)
norm_x = (x_idx - center_x) / (mob_w * 0.48)
radius = np.sqrt(norm_x**2 + norm_y**2)

radial_alpha = np.clip(1.0 - (radius - 0.78) / 0.20, 0.0, 1.0)
b_ch, g_ch, r_ch = mob_crop[:, :, 0].astype(float), mob_crop[:, :, 1].astype(float), mob_crop[:, :, 2].astype(float)
is_bg = (r_ch < 24) & (g_ch < 60)

final_alpha = radial_alpha * 255.0
final_alpha[is_bg & (radius > 0.65)] *= 0.15
final_alpha[is_bg & (radius > 0.80)] = 0.0

mob_rgba[:, :, 3] = np.uint8(np.clip(final_alpha, 0, 255))

out_mob_path = 'public/images/hero-tooth-3d-mobile.png'
cv2.imwrite(out_mob_path, mob_rgba)
print(f"Successfully saved mobile 3D tooth to {out_mob_path}! Resolution: {mob_w}x{mob_h}")
print("Done!")
