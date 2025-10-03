from PIL import Image

def create_checkered_floor(size=32, color1=(64, 128, 192), color2=(80, 144, 208)):
    """Creates a checkered floor tile."""
    img = Image.new('RGB', (size, size))
    pixels = img.load()
    for i in range(size):
        for j in range(size):
            if (i // (size / 2) + j // (size / 2)) % 2 == 0:
                pixels[i, j] = color1
            else:
                pixels[i, j] = color2
    return img

def create_wall(size=32, color=(200, 200, 200), border_color=(160, 160, 160)):
    """Creates a wall tile with a border."""
    img = Image.new('RGB', (size, size), color=border_color)
    inner_size = size - 4
    inner_img = Image.new('RGB', (inner_size, inner_size), color=color)
    img.paste(inner_img, (2, 2))
    return img

def create_player_spritesheet(size=32):
    """Creates a player character spritesheet."""
    sheet = Image.new('RGBA', (size * 4, size * 4), (0, 0, 0, 0))

    # Define colors
    skin = (255, 224, 192)
    hair = (50, 25, 0)
    shirt = (0, 128, 255)
    pants = (0, 64, 128)

    # Create individual sprites (down, up, left, right)
    for i in range(4):
        sprite = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        pixels = sprite.load()

        # Simplified character design
        # Body
        for x in range(10, 22):
            for y in range(16, 28):
                pixels[x, y] = shirt
        # Head
        for x in range(12, 20):
            for y in range(8, 16):
                pixels[x, y] = skin
        # Hair
        for x in range(12, 20):
            for y in range(6, 10):
                pixels[x, y] = hair

        sheet.paste(sprite, (i * size, 0))

    return sheet

def create_desk(size=32):
    """Creates a desk sprite."""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    pixels = img.load()
    # Desk top
    for x in range(2, 30):
        for y in range(8, 24):
            pixels[x, y] = (139, 69, 19)
    # Legs
    for y in range(24, 28):
        pixels[4, y] = pixels[5, y] = (100, 40, 0)
        pixels[26, y] = pixels[27, y] = (100, 40, 0)
    return img

def create_computer(size=32):
    """Creates a computer sprite."""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    pixels = img.load()
    # Screen
    for x in range(8, 24):
        for y in range(4, 18):
            pixels[x, y] = (32, 32, 32)
    # Stand
    for x in range(14, 18):
        for y in range(18, 22):
            pixels[x, y] = (128, 128, 128)
    return img

def create_plant(size=32):
    """Creates a decorative plant sprite."""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    pixels = img.load()
    # Pot
    for x in range(10, 22):
        for y in range(20, 28):
            pixels[x, y] = (210, 105, 30)
    # Leaves
    pixels[16, 10] = pixels[17, 11] = (0, 128, 0)
    pixels[14, 12] = pixels[15, 13] = (0, 128, 0)
    pixels[18, 12] = pixels[19, 13] = (0, 128, 0)
    for x in range(12, 20):
        for y in range(14, 20):
            pixels[x, y] = (0, 128, 0)
    return img

# Generate and save all assets
create_checkered_floor().save('floor.png')
create_wall().save('wall.png')
create_player_spritesheet().save('player_sheet.png')
create_desk().save('desk.png')
create_computer().save('computer.png')
create_plant().save('plant.png')

print("Assets created successfully.")