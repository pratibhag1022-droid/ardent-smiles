import os
import cv2
import numpy as np
from PIL import Image

src_path = r'C:\Users\gopal\.gemini\antigravity\brain\f1919e02-361f-407d-8433-b51ad5048848\dental_tooth_hero_banner_scaled_1795755811007.jpg'
print(f"Loading base scaled banner from {src_path}...")
img = cv2.imread(src_path)
H, W, _ = img.shape
print(f"Input banner size: {W}x{H}")

# Step 1: Upward vertical centering shift
# In 768p, shift upward by 59px so tooth top is at y=128px (16.7%), bottom at y=705px (91.8%)
# Headroom: 128px above, 63px below. Accounting for navbar (~64px in 768p),
# space between navbar and tooth = 64px, space below pedestal = 63px. Exactly EQUAL!
shift_y = 59

shifted_full = np.zeros_like(img)
shifted_full[:-shift_y, :] = img[shift_y:, :]

# Extend bottom floor reflection and dark navy gradient
for r in range(H - shift_y, H):
    alpha = (r - (H - shift_y)) / shift_y
    shifted_full[r, :] = (img[-1, :].astype(float) * (1.0 - alpha * 0.5) + np.array([39, 17, 3]) * (alpha * 0.5)).astype(np.uint8)

# Smooth horizontal blend between left unshifted background and right shifted tooth
x1 = int(W * 0.38)
x2 = int(W * 0.48)
blend_w = x2 - x1

blend_mask = np.zeros((H, W), dtype=np.float32)
blend_mask[:, x2:] = 1.0
t = np.linspace(0, 1, blend_w)
s_curve = 0.5 * (1.0 - np.cos(np.pi * t))
blend_mask[:, x1:x2] = s_curve[None, :]

centered_banner = (shifted_full.astype(float) * blend_mask[:, :, None] + img.astype(float) * (1.0 - blend_mask[:, :, None])).astype(np.uint8)

# Step 2: Denoise
print("Denoising centered image...")
denoised = cv2.fastNlMeansDenoisingColored(centered_banner, None, h=2.5, hColor=2.5, templateWindowSize=5, searchWindowSize=15)

# Step 3: High-Quality Lanczos-4 Super-Resolution to 4K (3840 x 2160)
TARGET_W = 3840
TARGET_H = 2160
print(f"Upscaling to 4K Ultra-HD ({TARGET_W}x{TARGET_H}) via Lanczos-4...")
upscaled = cv2.resize(denoised, (TARGET_W, TARGET_H), interpolation=cv2.INTER_LANCZOS4)

# Step 4: Convert to LAB color space for luminance and chrominance enhancement
print("Processing LAB color channels for detail, contrast and lighting...")
lab = cv2.cvtColor(upscaled, cv2.COLOR_BGR2LAB)
l, a, b = cv2.split(lab)

# CLAHE for local contrast and depth
clahe = cv2.createCLAHE(clipLimit=1.6, tileGridSize=(24, 24))
l_clahe = clahe.apply(l)
l_contrast = cv2.addWeighted(l, 0.40, l_clahe, 0.60, 0)

# Multi-scale Unsharp Masking
print("Applying multi-scale unsharp masking...")
fine_blur = cv2.GaussianBlur(l_contrast, (0, 0), sigmaX=1.8, sigmaY=1.8)
fine_highpass = cv2.subtract(l_contrast, fine_blur)

med_blur = cv2.GaussianBlur(l_contrast, (0, 0), sigmaX=4.5, sigmaY=4.5)
med_highpass = cv2.subtract(l_contrast, med_blur)

l_sharp = cv2.addWeighted(l_contrast, 1.0, fine_highpass, 0.70, 0)
l_sharp = cv2.addWeighted(l_sharp, 1.0, med_highpass, 0.35, 0)

# Golden ribbons & Cyan floor rings enhancement
print("Enhancing golden ribbons and blue metallic glow...")
b_float = b.astype(np.float32)

gold_mask = (b > 136) & (l > 60)
b_float[gold_mask] = np.clip(b_float[gold_mask] * 1.15 + 3, 0, 255)

blue_mask = (b < 118) & (l > 35)
b_float[blue_mask] = np.clip(b_float[blue_mask] * 0.90 - 4, 0, 255)

b_enhanced = np.uint8(b_float)

enhanced_lab = cv2.merge([l_sharp, a, b_enhanced])
enhanced_bgr = cv2.cvtColor(enhanced_lab, cv2.COLOR_LAB2BGR)

# Ceramic Tooth Enamel Smoothing
print("Creating glossy ceramic tooth surface finish...")
bilateral = cv2.bilateralFilter(enhanced_bgr, d=7, sigmaColor=35, sigmaSpace=35)

l_norm = l_sharp.astype(float)
white_tooth_mask = (l_norm > 195) & (b > 115) & (b < 140) & (a > 120) & (a < 136)
white_mask_float = cv2.GaussianBlur(white_tooth_mask.astype(np.float32), (11, 11), 0)

final_bgr = (bilateral * white_mask_float[:, :, None] + enhanced_bgr * (1.0 - white_mask_float[:, :, None])).astype(np.uint8)

# Background smoothing on the left (x < 1700) to ensure zero banding
print("Ensuring smooth 4K background gradient on left side and seamless transition...")
left_bg = final_bgr[:, :1700].copy()
left_smooth = cv2.GaussianBlur(left_bg, (35, 35), 0)

trans_mask = np.ones((TARGET_H, 1700), dtype=np.float32)
trans_mask[:, 1400:1700] = np.linspace(1, 0, 300)[None, :]
left_blended = (left_smooth * trans_mask[:, :, None] + left_bg * (1.0 - trans_mask[:, :, None])).astype(np.uint8)

target_bgr = np.array([39, 17, 3], dtype=np.float32)
edge_fade_width = 300
fade_curve = np.linspace(1.0, 0.0, edge_fade_width)
for i in range(edge_fade_width):
    weight = fade_curve[i]
    left_blended[:, i] = np.clip(target_bgr * weight + left_blended[:, i].astype(np.float32) * (1.0 - weight), 0, 255).astype(np.uint8)

final_bgr[:, :1700] = left_blended

# Step 5: Save 4K Scene with 4:4:4 Chroma Subsampling and Quality 98
out_scene_path = 'public/images/ardent-hero-3d-scene.jpg'
print(f"Saving ultra-HD 4K vertically centered scene to {out_scene_path}...")
final_rgb = cv2.cvtColor(final_bgr, cv2.COLOR_BGR2RGB)
pil_scene = Image.fromarray(final_rgb)
pil_scene.save(out_scene_path, format='JPEG', quality=98, subsampling=0)
print(f"Successfully saved 4K scene! Dimensions: {pil_scene.size}")

# Step 6: Generate Vertically Centered Mobile Tooth Asset (hero-tooth-3d-mobile.png)
print("Extracting vertically centered mobile 3D tooth visual...")
# In 3840x2160, with the 165px upward shift:
# Top starts at ~360px, bottom at ~1980px
# X from ~1750 to ~3700
crop_x1 = 1750
crop_x2 = 3700
crop_y1 = 280
crop_y2 = 2050

tooth_mobile = final_bgr[crop_y1:crop_y2, crop_x1:crop_x2]
mob_h, mob_w, _ = tooth_mobile.shape
print(f"Mobile tooth visual size: {mob_w}x{mob_h}")

tooth_rgba = cv2.cvtColor(tooth_mobile, cv2.COLOR_BGR2BGRA)

cy, cx = mob_h * 0.50, mob_w * 0.50
ry, rx = mob_h * 0.48, mob_w * 0.48

y_indices, x_indices = np.ogrid[:mob_h, :mob_w]
dist = np.sqrt(((x_indices - cx) / rx) ** 2 + ((y_indices - cy) / ry) ** 2)

inner = 0.70
outer = 0.96
alpha = np.ones((mob_h, mob_w), dtype=np.float32)
mask_transition = (dist > inner) & (dist < outer)
alpha[dist >= outer] = 0.0
alpha[mask_transition] = 0.5 * (1.0 + np.cos(np.pi * (dist[mask_transition] - inner) / (outer - inner)))

bottom_start = int(mob_h * 0.90)
for r in range(bottom_start, mob_h):
    fade = (mob_h - 1 - r) / (mob_h - bottom_start)
    alpha[r, :] *= fade

tooth_rgba[:, :, 3] = np.uint8(alpha * 255)

out_mobile_path = 'public/images/hero-tooth-3d-mobile.png'
cv2.imwrite(out_mobile_path, tooth_rgba)
print(f"Successfully saved mobile 3D tooth to {out_mobile_path}! Dimensions: {mob_w}x{mob_h}")

# Save artifacts for evidence
artifacts_dir = r'C:\Users\gopal\.gemini\antigravity\brain\f1919e02-361f-407d-8433-b51ad5048848'
artifact_scene = os.path.join(artifacts_dir, 'hero_3d_vertically_centered_4k.jpg')
artifact_mobile = os.path.join(artifacts_dir, 'hero_tooth_vertically_centered_mobile.png')
pil_scene.save(artifact_scene, format='JPEG', quality=92)
cv2.imwrite(artifact_mobile, tooth_rgba)
print(f"Artifacts saved to {artifact_scene} and {artifact_mobile}")

print("Vertical centering and 4K pipeline completed successfully!")
