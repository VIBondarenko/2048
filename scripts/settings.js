document.getElementById('settings-button').addEventListener('click', () => {
    document.getElementById('settings-modal').style.display = 'block';
});

document.getElementById('close-settings').addEventListener('click', () => {
    document.getElementById('settings-modal').style.display = 'none';
});

document.getElementById('color-picker').addEventListener('input', (e) => {
    document.getElementById('game-container').style.backgroundColor = e.target.value;
});

document.getElementById('background-picker').addEventListener('input', (e) => {
    document.body.style.backgroundColor = e.target.value;
    updateButtonColor();
});

document.getElementById('animation-select').addEventListener('change', (e) => {
    const animation = e.target.value;
    document.body.className = ''; // Reset any existing animation classes
    removeSnowflakes();
    removeRaindrops();
    removeLeaves();
    if (animation !== 'none') {
        document.body.classList.add(animation);
        if (animation === 'falling-snow') {
            createSnowflakes();
        } else if (animation === 'falling-rain') {
            createRaindrops();
        } else if (animation === 'falling-leaves') {
            createLeaves();
        }
    }
});

document.getElementById('animation-speed').addEventListener('input', (e) => {
    const speed = e.target.value;
    document.documentElement.style.setProperty('--animation-speed', `${speed}s`);
});

function createSnowflakes() {
    const snowflakeContainer = document.createElement('div');
    snowflakeContainer.id = 'snowflake-container';
    snowflakeContainer.className = 'animation-container';
    document.body.appendChild(snowflakeContainer);

    for (let i = 0; i < 100; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.style.left = `${Math.random() * 100}vw`;
        snowflake.style.animationDuration = `${Math.random() * 3 + 2}s`;
        snowflakeContainer.appendChild(snowflake);
    }
}

function removeSnowflakes() {
    const snowflakeContainer = document.getElementById('snowflake-container');
    if (snowflakeContainer) {
        snowflakeContainer.remove();
    }
}

function createRaindrops() {
    const raindropContainer = document.createElement('div');
    raindropContainer.id = 'raindrop-container';
    raindropContainer.className = 'animation-container';
    document.body.appendChild(raindropContainer);

    for (let i = 0; i < 100; i++) {
        const raindrop = document.createElement('div');
        raindrop.className = 'raindrop';
        raindrop.style.left = `${Math.random() * 100}vw`;
        raindrop.style.animationDuration = `${Math.random() * 2 + 1}s`;
        raindropContainer.appendChild(raindrop);
    }
}

function removeRaindrops() {
    const raindropContainer = document.getElementById('raindrop-container');
    if (raindropContainer) {
        raindropContainer.remove();
    }
}

function createLeaves() {
    const leafContainer = document.createElement('div');
    leafContainer.id = 'leaf-container';
    leafContainer.className = 'animation-container';
    document.body.appendChild(leafContainer);

    for (let i = 0; i < 50; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        leaf.style.left = `${Math.random() * 100}vw`;
        leaf.style.animationDuration = `${Math.random() * 5 + 3}s`;
        leafContainer.appendChild(leaf);
    }
}

function removeLeaves() {
    const leafContainer = document.getElementById('leaf-container');
    if (leafContainer) {
        leafContainer.remove();
    }
}

function updateButtonColor() {
    const bgColor = window.getComputedStyle(document.body).backgroundColor;
    const button = document.getElementById('settings-button');
    button.style.backgroundColor = bgColor;
    button.style.color = getContrastYIQ(bgColor);
}

function getContrastYIQ(hexcolor) {
    hexcolor = hexcolor.replace("#", "");
    const r = parseInt(hexcolor.substr(0, 2), 16);
    const g = parseInt(hexcolor.substr(2, 2), 16);
    const b = parseInt(hexcolor.substr(4, 2), 16);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? 'black' : 'white';
}

document.getElementById('background-picker').addEventListener('input', (e) => {
    document.body.style.backgroundColor = e.target.value;
    updateButtonColor();
});

document.getElementById('save-settings').addEventListener('click', () => {
    const gameContainerColor = document.getElementById('color-picker').value;
    const backgroundColor = document.getElementById('background-picker').value;
    const animation = document.getElementById('animation-select').value;
    const animationSpeed = document.getElementById('animation-speed').value;

    localStorage.setItem('gameContainerColor', gameContainerColor);
    localStorage.setItem('backgroundColor', backgroundColor);
    localStorage.setItem('animation', animation);
    localStorage.setItem('animationSpeed', animationSpeed);

    alert('Settings saved!');
});

function loadSettings() {
    const gameContainerColor = localStorage.getItem('gameContainerColor');
    const backgroundColor = localStorage.getItem('backgroundColor');
    const animation = localStorage.getItem('animation');
    const animationSpeed = localStorage.getItem('animationSpeed');

    if (gameContainerColor) {
        document.getElementById('game-container').style.backgroundColor = gameContainerColor;
        document.getElementById('color-picker').value = gameContainerColor;
    }
    if (backgroundColor) {
        document.body.style.backgroundColor = backgroundColor;
        document.getElementById('background-picker').value = backgroundColor;
        updateButtonColor();
    }
    if (animation) {
        document.body.className = animation;
        document.getElementById('animation-select').value = animation;
        if (animation === 'falling-snow') {
            createSnowflakes();
        } else if (animation === 'falling-rain') {
            createRaindrops();
        } else if (animation === 'falling-leaves') {
            createLeaves();
        }
    }
    if (animationSpeed) {
        document.documentElement.style.setProperty('--animation-speed', `${animationSpeed}s`);
        document.getElementById('animation-speed').value = animationSpeed;
    }
}

window.addEventListener('load', () => {
    updateButtonColor();
    loadSettings();
});
