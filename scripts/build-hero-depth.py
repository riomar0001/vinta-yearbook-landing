"""Build the layer maps that src/heroScene.ts uses to turn the hero photo into 3D.

Run from the project root after changing hero-yearbook.jpg (needs opencv-python and numpy):
    python scripts/build-hero-depth.py

The outlines are traced by hand in a 1600x900 frame, so a different photo needs new ones.
Disparity is 1 / distance. A flat surface has linear disparity across a photo, which is
why the desk and the shelves are exact without a depth-estimation model.
"""
import sys
from pathlib import Path

import cv2
import numpy as np

IMAGES = Path("public/images")
ASSETS = Path("src/assets")
W, H = 1600, 900

DESK = [(-9, 500), (160, 470), (280, 452), (301, 447), (601, 390), (805, 355), (1101, 309),
        (1200, 296), (1360, 273), (1420, 262), (1490, 254), (1511, 254), (1609, 318), (1609, 909), (-9, 909)]
LAMP = [(1143, 246), (1152, 240), (1160, 228), (1172, 210), (1190, 197), (1210, 188), (1232, 183),
        (1248, 181), (1249, 177), (1258, 172), (1264, 168), (1272, 145), (1273, 138), (1283, 135),
        (1296, 134), (1300, 124), (1296, 112), (1297, 102), (1303, 95), (1314, 93), (1328, 97),
        (1334, 102), (1337, 110), (1343, 106), (1345, 109), (1340, 121), (1342, 128), (1432, 216),
        (1437, 222), (1448, 224), (1456, 231), (1458, 236), (1462, 233), (1469, 235), (1457, 252),
        (1451, 250), (1445, 250), (1436, 250), (1434, 262), (1380, 357), (1378, 364), (1383, 373),
        (1390, 373), (1389, 379), (1377, 392), (1390, 395), (1405, 403), (1418, 415), (1428, 427),
        (1432, 440), (1431, 452), (1424, 464), (1412, 475), (1393, 484), (1370, 488), (1345, 487),
        (1318, 480), (1295, 468), (1278, 455), (1269, 443), (1268, 430), (1272, 418), (1282, 407),
        (1300, 397), (1325, 390), (1340, 389), (1343, 384), (1343, 368), (1349, 360), (1360, 356),
        (1363, 350), (1415, 258), (1421, 248), (1420, 238), (1418, 229), (1424, 228), (1334, 136),
        (1326, 135), (1318, 131), (1318, 143), (1325, 147), (1329, 153), (1328, 160), (1322, 188),
        (1328, 200), (1340, 215), (1352, 238), (1359, 265), (1359, 313), (1352, 317), (1335, 312),
        (1285, 299), (1274, 305), (1258, 311), (1246, 312), (1237, 309), (1230, 300), (1218, 292),
        (1212, 277), (1180, 264), (1155, 255)]
INK = [(1385, 512), (1408, 507), (1430, 514), (1431, 530), (1443, 550), (1440, 578), (1400, 597),
       (1366, 580), (1364, 550), (1384, 535)]
# (outline, top cover, height of the cover above the desk)
BOOKS = [
    ([(1014, 362), (1026, 363), (1238, 401), (1232, 425), (1234, 440), (1239, 443), (1157, 655),
      (1150, 657), (910, 600), (900, 592), (893, 575), (896, 562), (1008, 378)],
     [(1014, 362), (1026, 363), (1238, 401), (1153, 619), (896, 562)], 0.07),
    ([(-9, 473), (33, 449), (152, 471), (153, 478), (150, 482), (158, 503), (158, 513), (193, 521),
      (194, 526), (189, 536), (200, 556), (201, 562), (-9, 702)],
     [(-9, 473), (33, 449), (152, 471), (-9, 590)], 0.14),
    ([(-9, 740), (105, 682), (118, 682), (258, 794), (263, 824), (135, 909), (-9, 909)],
     [(-9, 740), (105, 682), (118, 682), (258, 796), (90, 909), (-9, 909)], 0.07),
]

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)


def desk_disparity(y):
    return 0.35 + 0.65 * y / H  # keep in step with DESK_DISPARITY in src/heroScene.ts


def polygon(points):
    mask = np.zeros((H, W), np.uint8)
    cv2.fillPoly(mask, [np.array(points, np.int32)], 1)
    return mask


def snap_to_edges(photo, mask, band=3):
    """Move a traced outline onto the real edge, searching only `band` pixels either way."""
    kernel = np.ones((band * 2 + 1, band * 2 + 1), np.uint8)
    labels = np.where(mask == 1, cv2.GC_PR_FGD, cv2.GC_PR_BGD).astype(np.uint8)
    labels[cv2.erode(mask, kernel) == 1] = cv2.GC_FGD
    labels[cv2.dilate(mask, kernel) == 0] = cv2.GC_BGD
    cv2.grabCut(photo, labels, None, np.zeros((1, 65)), np.zeros((1, 65)), 3, cv2.GC_INIT_WITH_MASK)
    found = np.isin(labels, (cv2.GC_FGD, cv2.GC_PR_FGD)).astype(np.uint8)
    return cv2.morphologyEx(found, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))


def book_disparity(mask, cover_points, height):
    cover = polygon(cover_points)
    to_outside = cv2.distanceTransform(mask, cv2.DIST_L2, 5)
    to_cover = cv2.distanceTransform(1 - cover, cv2.DIST_L2, 5)
    lift = np.where(cover == 1, 1.0, to_outside / np.maximum(to_outside + to_cover, 1e-3))
    return desk_disparity(yy) * (1 + height * lift)


def fill_hidden(photo, hidden):
    """Repaint only a strip inside each hidden area: the camera never uncovers more."""
    hidden = cv2.dilate(hidden, np.ones((5, 5), np.uint8))
    strip = hidden & (cv2.erode(hidden, np.ones((121, 121), np.uint8), borderValue=1) ^ 1)
    return cv2.inpaint(photo, strip, 5, cv2.INPAINT_TELEA)


def fill_shelves_behind_lamp(filled, photo, lamp, desk):
    """Blend in books from the next bookcase: a plain smear there reads as a ghost lamp."""
    offset_x, offset_y = 330, -40  # from the middle bookcase to the one behind the lamp
    books = cv2.warpAffine(photo, np.float32([[1, 0, offset_x], [0, 1, offset_y]]), (W, H))
    hole = cv2.dilate(lamp, np.ones((11, 11), np.uint8)) & (1 - desk)
    x, y, width, height = cv2.boundingRect(hole)
    center = (x + width // 2, y + height // 2)
    return cv2.seamlessClone(books, filled, hole * 255, center, cv2.NORMAL_CLONE)


source = cv2.imread(str(IMAGES / "hero-yearbook.jpg"))
if source is None:
    sys.exit("public/images/hero-yearbook.jpg not found. Run this from the project root.")
photo = cv2.resize(source, (W, H), interpolation=cv2.INTER_AREA)

lamp = snap_to_edges(photo, polygon(LAMP))
parts = [(lamp, 0.69 + 0.0003 * (440 - yy))]
parts.append((snap_to_edges(photo, polygon(INK)), np.full((H, W), desk_disparity(585), np.float32)))
for outline, cover, height in BOOKS:
    mask = snap_to_edges(photo, polygon(outline), 2)
    parts.append((mask, book_disparity(mask, cover, height)))

# Each pixel outside the objects copies its nearest object, so mesh edges never tear.
distances = np.stack([cv2.distanceTransform(1 - mask, cv2.DIST_L2, 5) for mask, _ in parts])
disparity = np.take_along_axis(np.stack([d for _, d in parts]), distances.argmin(0)[None], 0)[0]
disparity = cv2.GaussianBlur(disparity.astype(np.float32), (0, 0), 2)

# The extra rim carries each object's own glow with it instead of leaving it behind.
objects = cv2.dilate(np.max([mask for mask, _ in parts], axis=0), np.ones((7, 7), np.uint8))
desk = polygon(DESK)


def soften(mask):
    return cv2.GaussianBlur(mask.astype(np.float32), (0, 0), 0.8)


# OpenCV writes BGR: red = desk mask, green = object mask, blue = object disparity.
layers = np.dstack([disparity, soften(objects), soften(desk)])
cv2.imwrite(str(ASSETS / "hero-layers.png"), np.round(np.clip(layers, 0, 1) * 255).astype(np.uint8))
quality = [cv2.IMWRITE_JPEG_QUALITY, 85]
shelves = fill_shelves_behind_lamp(fill_hidden(photo, desk | objects), photo, lamp, desk)
cv2.imwrite(str(ASSETS / "hero-behind-desk.jpg"), shelves, quality)
cv2.imwrite(str(ASSETS / "hero-behind-objects.jpg"), fill_hidden(photo, objects), quality)
