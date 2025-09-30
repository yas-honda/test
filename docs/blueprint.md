# **App Name**: Block Drop

## Core Features:

- Random Tetromino Generation: Generate a random tetromino from the seven available shapes and colors at the top of the playfield.
- Movement and Rotation: Allow the user to control the tetromino's movement (left, right, soft drop) and rotation using keyboard inputs.
- Collision Detection: Detect collisions between the falling tetromino and the boundaries of the playing field and already placed blocks. Also include game over detection (when a new tetromino cannot be placed at the starting position).
- Line Clearing: Identify completed horizontal lines and remove them. Shift the blocks above the cleared lines down by one row.
- Score Keeping: Track the score based on the number of lines cleared (e.g., 1 line = 100 points, 4 lines = 800 points).
- Next Tetromino Preview: Show a preview of the upcoming tetromino to allow the user to plan their moves. This tool considers what shape will be easiest to place, given the current configuration of existing blocks.
- Score and Preview Display: Visually display the current score and the preview of the next tetromino in the game window.

## Style Guidelines:

- Primary color: Dark teal (#468499), balancing natural feelings with technology
- Background color: Very dark grayish teal (#242F32), appropriate to a dark color scheme and visually aligned to the primary
- Accent color: Bright gold (#FFC107), for maximum contrast with the other colors.
- Body and headline font: 'Inter', a grotesque sans-serif, offering a modern and neutral aesthetic.
- Use simple, geometric icons to represent in-game elements.
- Maintain a clean and minimalist layout to focus on the core gameplay.
- Use subtle animations for tetromino movement and line clearing to enhance the user experience.