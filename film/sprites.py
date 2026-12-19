# Turns the rendered frames (frames/t<n>.jpg) into a still and a 5 x 5 turn sheet for each product.
from PIL import Image

W, H = 480, 256
for i, name in enumerate(["pamphlets", "brochures", "stickers", "cards", "posters", "stationery"]):
    sheet = Image.new("RGB", (W * 5, H * 5))
    for f in range(25):
        sheet.paste(Image.open(f"frames/t{i * 100 + f}.jpg").resize((W, H), Image.LANCZOS), ((f % 5) * W, (f // 5) * H))
    sheet.save(f"../public/products3d/{name}-turn.webp", quality=72, method=6)
    Image.open(f"frames/t{i * 100 + 12}.jpg").resize((800, 427), Image.LANCZOS).save(f"../public/products3d/{name}.webp", quality=82, method=6)
