#!/usr/bin/env python
"""Cult of the Lamb —— Hub 插画合成

用包内已导出的真实游戏贴图（五芒星线稿、地面瓦片、树、神像、月亮）
合成 5 张阶段卡插画 + 1 张 hero 背景。

用法：python scripts/cotl/make-hub-art.py
输出：public/images/games/cult-of-the-lamb/hub/stage-1..5.webp, hero.webp
"""
import os

from PIL import Image, ImageChops, ImageDraw, ImageFilter

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ICONS = r"C:\Users\46067\Desktop\cotl\icons"
OUT = os.path.join(REPO, "public", "images", "games", "cult-of-the-lamb", "hub")


def load(name):
    path = os.path.join(ICONS, name + ".png")
    return Image.open(path).convert("RGBA") if os.path.exists(path) else None


def gradient(size, top, bottom):
    w, h = size
    img = Image.new("RGB", (1, h))
    draw = ImageDraw.Draw(img)
    for y in range(h):
        t = y / max(1, h - 1)
        draw.point((0, y), fill=tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    return img.resize(size, Image.BILINEAR).convert("RGBA")


def tinted(img, color, alpha=1.0):
    layer = Image.new("RGBA", img.size, color + (0,))
    layer.putalpha(img.getchannel("A").point(lambda v: int(v * alpha)))
    return layer


def vignette(size, strength=130):
    w, h = size
    grad = Image.radial_gradient("L").resize((w, h), Image.BILINEAR)
    mask = grad.point(lambda v: 255 - int(v * (strength / 255.0)))
    return mask.filter(ImageFilter.GaussianBlur(12))


def glow(base, center, radius, color, alpha=110):
    layer = Image.new("RGBA", base.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    steps = 16
    for i in range(steps, 0, -1):
        r = int(radius * i / steps)
        a = int(alpha * (1 - i / steps) ** 2)
        draw.ellipse([center[0] - r, center[1] - r, center[0] + r, center[1] + r], fill=color + (a,))
    base.alpha_composite(layer.filter(ImageFilter.GaussianBlur(radius * 0.2)))


def ground_strip(tile, width, height, darken=0.22):
    if tile is None:
        return None
    t = tile.copy().resize((int(height * 1.05), int(height * 1.05)), Image.LANCZOS)
    strip = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    x = 0
    while x < width:
        strip.alpha_composite(t.crop((0, 0, t.width, min(t.height, height))), (x, 0))
        x += t.width
    shade = Image.new("RGBA", strip.size, (14, 6, 8, int(255 * darken)))
    strip.alpha_composite(shade)
    mask = Image.linear_gradient("L").resize((width, height), Image.BILINEAR)
    alpha = ImageChops.multiply(strip.getchannel("A"), mask)
    strip.putalpha(alpha)
    return strip


def scaled(sprite, height):
    ratio = height / sprite.height
    return sprite.resize((max(1, int(sprite.width * ratio)), height), Image.LANCZOS)


def paste_shadow(base, sprite, xy, shadow_alpha=110, blur=14):
    shadow = Image.new("RGBA", sprite.size, (0, 0, 0, 0))
    shadow.putalpha(sprite.getchannel("A").point(lambda v: int(v * shadow_alpha / 255)))
    shadow = shadow.filter(ImageFilter.GaussianBlur(blur))
    base.alpha_composite(shadow, (xy[0] + 5, xy[1] + 9))
    base.alpha_composite(sprite, xy)


def compose(size, sky, ground, focal, glyph=None, focal_h=0.76, ground_h=0.28,
            focal_x=0.5, glow_color=(255, 130, 90)):
    w, h = size
    canvas = gradient(size, *sky)

    if glyph is not None:
        g = glyph.resize((int(h * 1.2), int(h * 1.2)), Image.LANCZOS)
        canvas.alpha_composite(tinted(g, (232, 176, 118), 0.5), (w - g.width + 30, -int(h * 0.26)))

    if ground is not None:
        gh = int(h * ground_h)
        strip = ground_strip(ground, w, gh)
        canvas.alpha_composite(strip, (0, h - gh))

    if focal is not None:
        f = scaled(focal, int(h * focal_h))
        x = int(w * focal_x - f.width / 2)
        y = h - int(h * ground_h * 0.55) - f.height
        glow(canvas, (x + f.width // 2, y + int(f.height * 0.62)), int(h * 0.6), glow_color, 95)
        paste_shadow(canvas, f, (x, y))

    dark = Image.blend(canvas, Image.new("RGBA", size, (6, 2, 4, 255)), 0.72)
    return Image.composite(canvas, dark, vignette(size))


STAGES = [
    dict(out="stage-1.webp", sky=((124, 34, 34), (30, 10, 12)), ground=load("Icon_Tile_RedGrass"),
         focal=load("Icon_Halloween_Tree"), glyph=load("Pentagram-Star_1"),
         focal_h=0.82, ground_h=0.3, focal_x=0.44, glow_color=(255, 140, 80)),
    dict(out="stage-2.webp", sky=((30, 92, 82), (8, 26, 22)), ground=load("Icon_Tile_RedGrass"),
         focal=load("Icon_Sinful_Statue"), glyph=load("Pentagram-Snake"),
         focal_h=0.82, ground_h=0.27, focal_x=0.56, glow_color=(120, 240, 200)),
    dict(out="stage-3.webp", sky=((92, 40, 124), (18, 8, 28)), ground=load("Icon_Tile_Rocks"),
         focal=load("Icon_Wolf_Shrine"), glyph=load("Pentagram-Star_1"),
         focal_h=0.8, ground_h=0.28, focal_x=0.46, glow_color=(190, 140, 255)),
    dict(out="stage-4.webp", sky=((120, 26, 26), (26, 6, 6)), ground=load("Icon_Tile_Rocks"),
         focal=load("Icon_OfferingStatue"), glyph=load("Pentagram-Snake"),
         focal_h=0.8, ground_h=0.26, focal_x=0.5, glow_color=(255, 150, 90)),
    dict(out="stage-5.webp", sky=((44, 96, 132), (8, 24, 36)), ground=load("Icon_Tile_FloweryRocky"),
         focal=load("Icon_Xmas_Tree"), glyph=load("Pentagram-SnowFlake"),
         focal_h=0.82, ground_h=0.3, focal_x=0.5, glow_color=(150, 210, 255)),
]


def hero():
    """右侧林缘 + 五芒星 + 月亮；左侧留白给标题。树保留原画质，只压暗，不做剪影。"""
    w, h = 1600, 620
    canvas = gradient((w, h), (118, 30, 36), (10, 4, 6))

    glow(canvas, (int(w * 0.74), int(h * 0.58)), 380, (255, 115, 70), 78)

    glyph = load("Pentagram-Star_1")
    if glyph is not None:
        g = glyph.resize((700, 700), Image.LANCZOS)
        canvas.alpha_composite(tinted(g, (236, 172, 112), 0.4), (w - 560, -140))

    moon = load("Moon")
    if moon is not None:
        m = moon.resize((205, 205), Image.LANCZOS)
        canvas.alpha_composite(tinted(m, (255, 232, 200), 0.75), (w - 480, 26))

    ground = load("Icon_Tile_RedGrass")
    if ground is not None:
        strip = ground_strip(ground, w, 110, darken=0.46)
        canvas.alpha_composite(strip, (0, h - 110))

    trees = [t for t in (load("Icon_Halloween_Tree"), load("Icon_Xmas_Tree"),
                         load("Icon_CNY_Tree")) if t is not None]
    if trees:
        x = int(w * 0.34)
        i = 0
        while x < w + 80:
            tree = scaled(trees[i % len(trees)], 200 + (i * 67) % 150)
            dim = Image.eval(tree.convert("RGB"), lambda v: int(v * 0.34)).convert("RGBA")
            dim.putalpha(tree.getchannel("A"))
            dim = dim.filter(ImageFilter.GaussianBlur(0.6))
            canvas.alpha_composite(dim, (int(x), int(h - tree.height * 0.82)))
            x += int(tree.width * 0.72)
            i += 1

    dark = Image.blend(canvas, Image.new("RGBA", (w, h), (6, 2, 4, 255)), 0.62)
    return Image.composite(canvas, dark, vignette((w, h), 115))

def main():
    os.makedirs(OUT, exist_ok=True)
    for spec in STAGES:
        spec = dict(spec)
        out = spec.pop("out")
        img = compose((480, 240), **spec)
        img.convert("RGB").save(os.path.join(OUT, out), "WEBP", quality=88, method=6)
        print("wrote", out)
    hero_img = hero()
    hero_img.convert("RGB").save(os.path.join(OUT, "hero.webp"), "WEBP", quality=86, method=6)
    print("wrote hero.webp", hero_img.size)


if __name__ == "__main__":
    main()
