// script.js
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('grid-container');
    const clearBtn = document.querySelector('.btn');
    const sizeInput = document.querySelector('#grid-size'); // Add this input in HTML
    const resizeBtn = document.querySelector('#resize-btn'); // Add this button in HTML
    
    function createGrid(size) {
        container.innerHTML = '';
        
        const itemSize = `calc(100% / ${size})`;
        
        for (let i = 0; i < size * size; i++) {
            const div = document.createElement('div');
            div.classList.add('grid-item');
            div.style.width = itemSize;
            div.style.height = itemSize;
            
            div.addEventListener('mouseenter', () => {
                div.style.backgroundColor = 'green';
            });
            
            container.appendChild(div);
        }
    }
    
    function clearGrid() {
        const gridItems = document.querySelectorAll('.grid-item');
        gridItems.forEach(item => {
            item.style.backgroundColor = '';
        });
    }
    
    function changeGridSize() {
        const newSize = parseInt(sizeInput.value);
        if (newSize > 0 && newSize <= 100) {
            createGrid(newSize);
        }
    }
    
    // Button listeners
    clearBtn.addEventListener('click', clearGrid);
    resizeBtn.addEventListener('click', changeGridSize);
    
    // Initial grid
    createGrid(16);
});