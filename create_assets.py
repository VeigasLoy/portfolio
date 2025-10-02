from PIL import Image

# Create a 16x16 red square for the player
player_img = Image.new('RGB', (16, 16), color = 'red')
player_img.save('player.png')

# Create a 16x16 green square for a grass tile
grass_img = Image.new('RGB', (16, 16), color = 'green')
grass_img.save('grass.png')

# Create a 16x16 gray square for a wall tile
wall_img = Image.new('RGB', (16, 16), color = 'gray')
wall_img.save('wall.png')