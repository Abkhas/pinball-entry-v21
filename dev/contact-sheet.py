# RAMEN ALLEY contact sheet: the judge's view - the cover fitted inside
# 768x480 on top, the other three in a row beneath, never enlarged. Used
# for the thumbnail shrink test: the ball must be findable in under a
# second and the bottom third must read as dense as the top third.
from PIL import Image

W = 768
cover = Image.open('screenshots/1-cover.jpg')
cover.thumbnail((W, 480))
sheet = Image.new('RGB', (W, 480 + 300), (20, 16, 43))
sheet.paste(cover, ((W - cover.width) // 2, (480 - cover.height) // 2))
x = 8
for name in ['2-play.jpg', '3-burst.jpg', '4-proof.jpg']:
    im = Image.open(f'screenshots/{name}')
    im.thumbnail((240, 280))
    sheet.paste(im, (x, 480 + (280 - im.height) // 2))
    x += 256
sheet.save('dev/contact-sheet.jpg', quality=85)
print('contact sheet:', sheet.size)
