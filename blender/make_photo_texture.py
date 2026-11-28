"""Builds blender/tex/photo_rodeo.png: the street photo Sunny hands Shame (Angela on the sidewalk, grainy).
Run with Pillow + numpy:  python blender/make_photo_texture.py"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bg = Image.open(os.path.join(G, 'assets/scenes/valet/back-day.webp')).convert('RGB').crop((1180, 330, 1920, 885)).resize((1000, 750), Image.LANCZOS)
fig = Image.open(os.path.join(G, 'assets/characters/angela/walk-hat.webp')).convert('RGBA')
h = 500   # head to heel, hat included
fig = fig.resize((round(fig.width * h / fig.height), h), Image.LANCZOS)
fig = ImageEnhance.Brightness(fig).enhance(0.9)
x, feet = 300, 700
sh = Image.new('RGBA', bg.size, (0, 0, 0, 0))
ImageDraw.Draw(sh).ellipse((x + 30, feet - 12, x + fig.width - 20, feet + 10), fill=(0, 0, 0, 120))
bg = bg.convert('RGBA')
bg.alpha_composite(sh.filter(ImageFilter.GaussianBlur(7)))
bg.alpha_composite(fig, (x, feet - h))
im = bg.convert('RGB').filter(ImageFilter.GaussianBlur(1.1))
im = ImageEnhance.Color(im).enhance(0.6)
a = np.asarray(im).astype(np.float32)
a = a * np.array([1.06, 1.0, 0.86]) + np.random.default_rng(3).normal(0, 9, a.shape)   # warm print, film grain
yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]
v = 1 - 0.45 * (((xx - a.shape[1] / 2) / a.shape[1]) ** 2 + ((yy - a.shape[0] / 2) / a.shape[0]) ** 2) * 2.2
a = np.clip(a * v[..., None], 0, 255).astype(np.uint8)
os.makedirs(os.path.join(G, 'blender/tex'), exist_ok=True)
Image.fromarray(a).save(os.path.join(G, 'blender/tex/photo_rodeo.png'))
print('wrote blender/tex/photo_rodeo.png')
