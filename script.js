
        const canvas = document.getElementById('game');
        const ctx = canvas.getContext('2d');

        // Player
        let player = {
            x: 150,
            y: 320,
            width: 45,
            height: 65,
            speed: 7,
            velY: 0,
            jumping: false,
            frame: 0,
            direction: 1,
            state: 'idle'
        };

        let keys = {};
        let groundY = 320;
        let gravity = 0.85;
        let jumpPower = -19;

        let bgX = 0;
        let bgSpeed = 5;

        function drawCharacter() {
            ctx.save();
            ctx.translate(player.x + player.width/2, player.y + player.height/2);
            if (player.direction === -1) ctx.scale(-1, 1);

            // Body
            ctx.fillStyle = '#00aaff';
            ctx.fillRect(-20, -28, 40, 50);

            // Head
            ctx.fillStyle = '#ffdd88';
            ctx.beginPath();
            ctx.arc(0, -38, 19, 0, Math.PI * 2);
            ctx.fill();

            // Eye
            ctx.fillStyle = '#222';
            ctx.beginPath();
            ctx.arc(9, -40, 5, 0, Math.PI * 2);
            ctx.fill();

            // Leg animation
            let legAngle = (player.state === 'walk') ? Math.sin(player.frame * 0.35) * 25 : 0;

            ctx.strokeStyle = '#003366';
            ctx.lineWidth = 9;
            ctx.lineCap = "round";

            ctx.beginPath();
            ctx.moveTo(-12, 18);
            ctx.lineTo(-12 + Math.sin(legAngle) * 10, 38);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(12, 18);
            ctx.lineTo(12 - Math.sin(legAngle) * 10, 38);
            ctx.stroke();

            ctx.restore();
        }

        function update() {
            let moving = false;

            if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
                player.x -= player.speed;
                player.direction = -1;
                moving = true;
            }
            if (keys['ArrowRight'] || keys['d'] || keys['D']) {
                player.x += player.speed;
                player.direction = 1;
                moving = true;
            }

            if ((keys[' '] || keys['Space']) && !player.jumping) {
                player.velY = jumpPower;
                player.jumping = true;
            }

            player.velY += gravity;
            player.y += player.velY;

            if (player.y >= groundY) {
                player.y = groundY;
                player.velY = 0;
                player.jumping = false;
            }

            if (!player.jumping) {
                player.state = moving ? 'walk' : 'idle';
            }

            if (moving || player.jumping) {
                player.frame += 0.3;
            } else {
                player.frame = 0;
            }

            if (moving) bgX -= bgSpeed * player.direction;

            // Boundaries
            if (player.x < 20) player.x = 20;
            if (player.x > canvas.width - player.width - 20) player.x = canvas.width - player.width - 20;
        }

        function drawBackground() {
            // Sky
            ctx.fillStyle = '#87CEEB';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Ground
            ctx.fillStyle = '#4CAF50';
            ctx.fillRect(0, groundY + 35, canvas.width, canvas.height);

            // Grass
            ctx.strokeStyle = '#2E7D32';
            ctx.lineWidth = 4;
            for (let i = -5; i < 25; i++) {
                let x = (i * 70 + (bgX % 70)) % (canvas.width + 200) - 80;
                ctx.beginPath();
                ctx.moveTo(x, groundY + 40);
                ctx.lineTo(x + 28, groundY + 12);
                ctx.stroke();
            }

            // Cloud
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.ellipse(250 + (bgX * 0.12) % 1200, 100, 60, 30, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        function gameLoop() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawBackground();
            update();
            drawCharacter();
            requestAnimationFrame(gameLoop);
        }

        // Keyboard
        window.addEventListener('keydown', e => {
            keys[e.key] = true;
            if (e.key === ' ' && !player.jumping) e.preventDefault();
        });

        window.addEventListener('keyup', e => {
            keys[e.key] = false;
        });

        // Full Screen Function
        function toggleFullScreen() {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
        }

        // Start Game
        gameLoop();

        console.log("%c✅ 2D Character Animation - Full Screen Mode Ready!", "color: #00ffcc; font-size: 16px;");
