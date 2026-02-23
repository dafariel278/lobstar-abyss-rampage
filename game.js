let scene, camera, renderer;
let lobster, enemies = [];
let speed = 0.2;
let gameStarted = false;

function startGame() {
    document.getElementById("startScreen").style.display = "none";
    init();
    animate();
}

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x001f3f);

    camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
    camera.position.set(0, 5, 10);

    renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5,10,7);
    scene.add(light);

    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(100, 100),
        new THREE.MeshStandardMaterial({color: 0x003366})
    );
    floor.rotation.x = -Math.PI/2;
    scene.add(floor);

    const lobsterGeo = new THREE.BoxGeometry(1,1,2);
    const lobsterMat = new THREE.MeshStandardMaterial({color: 0xff0000});
    lobster = new THREE.Mesh(lobsterGeo, lobsterMat);
    lobster.position.y = 0.5;
    scene.add(lobster);

    spawnEnemy();

    window.addEventListener("keydown", movePlayer);
}

function spawnEnemy() {
    const enemyGeo = new THREE.BoxGeometry(1,1,1);
    const enemyMat = new THREE.MeshStandardMaterial({color: 0x00ff00});
    const enemy = new THREE.Mesh(enemyGeo, enemyMat);
    enemy.position.set((Math.random()-0.5)*5, 0.5, -20);
    scene.add(enemy);
    enemies.push(enemy);
}

function movePlayer(e) {
    if(e.key === "ArrowLeft") lobster.position.x -= 1;
    if(e.key === "ArrowRight") lobster.position.x += 1;
    if(e.key === " ") attack();
}

function attack() {
    enemies.forEach((enemy, index) => {
        if(lobster.position.distanceTo(enemy.position) < 2) {
            scene.remove(enemy);
            enemies.splice(index,1);
            spawnEnemy();
        }
    });
}

function animate() {
    requestAnimationFrame(animate);

    enemies.forEach(enemy => {
        enemy.position.z += speed;

        if(enemy.position.z > 5) {
            document.getElementById("gameOverScreen").style.display = "block";
        }
    });

    renderer.render(scene, camera);
}
