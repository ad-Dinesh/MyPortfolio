
const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
};


const darkModeBtn = document.createElement('button');
darkModeBtn.innerText = 'Toggle Dark Mode';
darkModeBtn.style.position = 'fixed';
darkModeBtn.style.bottom = '20px';
darkModeBtn.style.right = '20px';
darkModeBtn.style.padding = '10px';
darkModeBtn.style.backgroundColor = '#3498db';
darkModeBtn.style.color = '#fff';
darkModeBtn.style.border = 'none';
darkModeBtn.style.borderRadius = '5px';
darkModeBtn.style.cursor = 'pointer';
darkModeBtn.style.zIndex = '1000';
darkModeBtn.onclick = toggleDarkMode;
document.body.appendChild(darkModeBtn);


const darkStyle = document.createElement('style');
darkStyle.innerHTML = `
.dark-mode {
    background-color: #1a1a1a;
    color: #f5f5f5;
}
.dark-mode table {
    background-color: #2c2c2c;
}
.dark-mode header, .dark-mode footer {
    background-color: #111;
}
.dark-mode a {
    color: #1abc9c;
}
.dark-mode .section-title {
    color: #ecf0f1;
    border-bottom-color: #1abc9c;
}
`;
document.head.appendChild(darkStyle);


const title = document.querySelector('h2');
if (title) {
    const originalText = "Welcome to My Portfolio";
    let index = 0;

    const typeEffect = () => {
        if (index < originalText.length) {
            title.innerHTML = originalText.substring(0, index + 1) + '<span style="border-right: 2px solid; animation: blink 1s infinite"></span>';
            index++;
            setTimeout(typeEffect, 100);
        } else {
            title.innerHTML = originalText;
        }
    };

    
    const blinkStyle = document.createElement('style');
    blinkStyle.innerHTML = `
    @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
    }
    `;
    document.head.appendChild(blinkStyle);

    title.innerHTML = "";
    typeEffect();
}


const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});


const scrollBtn = document.createElement('button');
scrollBtn.innerText = '↑ Top';
scrollBtn.style.position = 'fixed';
scrollBtn.style.bottom = '60px';
scrollBtn.style.right = '20px';
scrollBtn.style.padding = '10px';
scrollBtn.style.backgroundColor = '#2c3e50';
scrollBtn.style.color = '#fff';
scrollBtn.style.border = 'none';
scrollBtn.style.borderRadius = '5px';
scrollBtn.style.cursor = 'pointer';
scrollBtn.style.display = 'none';
scrollBtn.style.zIndex = '1000';

scrollBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
document.body.appendChild(scrollBtn);


window.onscroll = () => {
    scrollBtn.style.display = window.scrollY > 200 ? 'block' : 'none';
};


document.addEventListener('DOMContentLoaded', function() {
    const tableCells = document.querySelectorAll('td');
    tableCells.forEach(cell => {
        cell.style.transition = 'all 0.3s ease';
        cell.onmouseenter = () => {
            cell.style.backgroundColor = 'rgba(52, 152, 219, 0.1)';
            cell.style.transform = 'scale(1.02)';
        };
        cell.onmouseleave = () => {
            cell.style.backgroundColor = '';
            cell.style.transform = 'scale(1)';
        };
    });
});