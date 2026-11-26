import os
import cv2
import numpy as np
from PIL import Image

src_path = r'C:\Users\gopal\.gemini\antigravity\brain\f1919e02-361f-407d-8433-b51ad5048848\dental_tooth_hero_banner_1795716655665.jpg'
print(f"Loading clean banner from {src_path}...")
img = cv2.imread(src_path)
h, w, c = img.shape
print(f"Input banner size: {w}x{h}")

# Step 1: Pre-denoise
print("Denoising source image...")
denoised = cv2.fastNlMeansDenoisingColored(img, None, h=2.5, hColor=2.5, templateWindowSize=5, searchWindowSize=15)

# Step 2: High-Quality Lanczos-4 Super-Resolution to 4K (3840 x 2160)
TARGET_W = 3840
TARGET_H = 2160
print(f"Upscaling to 4K Ultra-HD ({TARGET_W}x{TARGET_H}) via Lanczos-4...")
upscaled = cv2.resize(denoised, (TARGET_W, TARGET_H), interpolation=cv2.INTER_LANCZOS4)

# Step 3: Convert to LAB color space for luminance and chrominance enhancement
print("Processing LAB color channels for detail, contrast and lighting...")
lab = cv2.cvtColor(upscaled, cv2.COLOR_BGR2LAB)
l, a, b = cv2.split(lab)

# CLAHE for local contrast and depth
clahe = cv2.createCLAHE(clipLimit=1.6, tileGridSize=(24, 24))
l_clahe = clahe.apply(l)
l_contrast = cv2.addWeighted(l, 0.40, l_clahe, 0.60, 0)

# Multi-scale Unsharp Masking for fine architectural details & metallic edges
print("Applying multi-scale unsharp masking...")
fine_blur = cv2.GaussianBlur(l_contrast, (0, 0), sigmaX=1.8, sigmaY=1.8)
fine_highpass = cv2.subtract(l_contrast, fine_blur)

med_blur = cv2.GaussianBlur(l_contrast, (0, 0), sigmaX=4.5, sigmaY=4.5)
med_highpass = cv2.subtract(l_contrast, med_blur)

l_sharp = cv2.addWeighted(l_contrast, 1.0, fine_highpass, 0.70, 0)
l_sharp = cv2.addWeighted(l_sharp, 1.0, med_highpass, 0.35, 0)

# Step 4: Vibrant Gold & Metallic Blue Light Enhancement
print("Enhancing golden ribbons and blue metallic glow...")
b_float = b.astype(np.float32)

# Golden ribbons: in LAB, yellow/gold has high b (> 136)
gold_mask = (b > 136) & (l > 60)
b_float[gold_mask] = np.clip(b_float[gold_mask] * 1.15 + 3, 0, 255)

# Metallic blue & cyan floor rings: in LAB, blue has low b (< 118)
blue_mask = (b < 118) & (l > 35)
b_float[blue_mask] = np.clip(b_float[blue_mask] * 0.90 - 4, 0, 255)

b_enhanced = np.uint8(b_float)

# Merge enhanced channels
enhanced_lab = cv2.merge([l_sharp, a, b_enhanced])
enhanced_bgr = cv2.cvtColor(enhanced_lab, cv2.COLOR_LAB2BGR)

# Step 5: Ceramic Tooth Enamel Smoothing (Glossy Ceramic 3D Look)
print("Creating glossy ceramic tooth surface finish...")
bilateral = cv2.bilateralFilter(enhanced_bgr, d=7, sigmaColor=35, sigmaSpace=35)

l_norm = l_sharp.astype(float)
white_tooth_mask = (l_norm > 200) & (b > 115) & (b < 140) & (a > 120) & (a < 136)
white_mask_float = cv2.GaussianBlur(white_tooth_mask.astype(np.float32), (11, 11), 0)

final_bgr = (bilateral * white_mask_float[:, :, None] + enhanced_bgr * (1.0 - white_mask_float[:, :, None])).astype(np.uint8)

# Step 6: Background smoothing on the left (x < 1700) to ensure zero banding
print("Ensuring smooth 4K background gradient on left side and seamless transition...")
left_bg = final_bgr[:, :1700].copy()
left_smooth = cv2.GaussianBlur(left_bg, (35, 35), 0)

# Transition mask from x=1400 to 1700
trans_mask = np.ones((TARGET_H, 1700), dtype=np.float32)
trans_mask[:, 1400:1700] = np.linspace(1, 0, 300)[None, :]
left_blended = (left_smooth * trans_mask[:, :, None] + left_bg * (1.0 - trans_mask[:, :, None])).astype(np.uint8)

# Target background color is #031127 (BGR: 39, 17, 3)
target_bgr = np.array([39, 17, 3], dtype=np.float32)
edge_fade_width = 300
fade_curve = np.linspace(1.0, 0.0, edge_fade_width)
for i in range(edge_fade_width):
    weight = fade_curve[i]
    left_blended[:, i] = np.clip(target_bgr * weight + left_blended[:, i].astype(np.float32) * (1.0 - weight), 0, 255).astype(np.uint8)

final_bgr[:, :1700] = left_blended

# Step 7: Save 4K Scene with 4:4:4 Chroma Subsampling and Quality 98
out_scene_path = 'public/images/ardent-hero-3d-scene.jpg'
print(f"Saving ultra-HD 4K scene to {out_scene_path}...")
final_rgb = cv2.cvtColor(final_bgr, cv2.COLOR_BGR2RGB)
pil_scene = Image.fromarray(final_rgb)
pil_scene.save(out_scene_path, format='JPEG', quality=98, subsampling=0)
print(f"Successfully saved 4K scene! Dimensions: {pil_scene.size}")

# Step 8: Generate Enhanced 4K Mobile Tooth Asset (hero-tooth-3d-mobile.png)
print("Extracting high-definition mobile 3D tooth visual...")
# In 3840x2160, the tooth and clean pedestal is approximately x: 1720..3680, y: 150..2100
crop_x1 = 1720
crop_x2 = 3700
crop_y1 = 120
crop_y2 = 2120

tooth_mobile = final_bgr[crop_y1:crop_y2, crop_x1:crop_x2]
mob_h, mob_w, _ = tooth_mobile.shape
print(f"Mobile tooth visual size: {mob_w}x{mob_h}")

tooth_rgba = cv2.cvtColor(tooth_mobile, cv2.COLOR_BGR2BGRA)

# Feather edges smoothly
y_coords, x_coords = np.indices((mob_h, mob_w))
dist_top = y_coords
dist_bottom = mob_h - 1 - y_coords
dist_left = x_coords
dist_right = mob_w - 1 - x_coords

min_dist = np.minimum(np.minimum(dist_top, dist_bottom), np.minimum(dist_left, dist_right))
feather_dist = 60.0
alpha_channel = np.clip(min_dist / feather_dist, 0.0, 1.0)
tooth_rgba[:, :, 3] = np.uint8(alpha_channel * 255)

out_mobile_path = 'public/images/hero-tooth-3d-mobile.png'
cv2.imwrite(out_mobile_path, tooth_rgba)
print(f"Successfully saved mobile 3D tooth to {out_mobile_path}! Dimensions: {mob_w}x{mob_h}")

# Also copy to artifacts directory for visual inspection and evidence
artifacts_dir = r'C:\Users\gopal\.gemini\antigravity\brain\f1919e02-361f-407d-8433-b51ad5048848'
artifact_scene = os.path.join(artifacts_dir, 'hero_3d_clean_pedestal_4k.jpg')
artifact_mobile = os.path.join(artifacts_dir, 'hero_tooth_clean_pedestal_mobile.png')
pil_scene.save(artifact_scene, format='JPEG', quality=92)
cv2.imwrite(artifact_mobile, tooth_rgba)
print(f"Artifacts saved to {artifact_scene} and {artifact_mobile}")

print("All processing finished successfully!")
