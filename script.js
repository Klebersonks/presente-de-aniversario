const rows = 3;
const cols = 3;
const totalPieces = rows * cols;

const correctOrder = Array.from({ length: totalPieces }, (_, i) => i);

let currentOrder;
do {
    currentOrder = [...correctOrder].sort(() => Math.random() - 0.5);
} while (currentOrder.every((val, index) => val === correctOrder[index]));

const container = document.getElementById('puzzle-container');
const mensagemSecreta = document.getElementById('mensagem-secreta');
let firstSelectedPiece = null;

function renderPuzzle() {
    container.innerHTML = ''; 
    
    // Pega o tamanho atual da peça definido no CSS (seja no PC ou Celular)
    const pieceSize = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--piece-size'));

    currentOrder.forEach((pieceIndex, positionIndex) => {
        const piece = document.createElement('div');
        piece.classList.add('puzzle-piece');
        piece.dataset.position = positionIndex;
        piece.dataset.piece = pieceIndex;

        const row = Math.floor(pieceIndex / cols);
        const col = pieceIndex % cols;
        
        // Posiciona a imagem de forma responsiva
        piece.style.backgroundPosition = `-${col * pieceSize}px -${row * pieceSize}px`;

        piece.addEventListener('click', handlePieceClick);
        container.appendChild(piece);
    });
}

function handlePieceClick(e) {
    const clickedPiece = e.target;

    if (!firstSelectedPiece) {
        firstSelectedPiece = clickedPiece;
        // Coloca uma bordinha roxa neon na peça selecionada
        firstSelectedPiece.style.outline = '3px solid #b577ff';
        firstSelectedPiece.style.outlineOffset = '-3px';
    } else {
        if (firstSelectedPiece === clickedPiece) {
            firstSelectedPiece.style.outline = 'none';
            firstSelectedPiece = null;
            return;
        }

        const pos1 = parseInt(firstSelectedPiece.dataset.position);
        const pos2 = parseInt(clickedPiece.dataset.position);

        const temp = currentOrder[pos1];
        currentOrder[pos1] = currentOrder[pos2];
        currentOrder[pos2] = temp;

        firstSelectedPiece.style.outline = 'none';
        firstSelectedPiece = null;
        
        renderPuzzle();
        checkWin();
    }
}

function checkWin() {
    const won = currentOrder.every((val, index) => val === correctOrder[index]);
    
    if (won) {
        mensagemSecreta.classList.remove('hidden');
        document.querySelectorAll('.puzzle-piece').forEach(p => {
            p.style.border = 'none';
            p.style.cursor = 'default';
            p.removeEventListener('click', handlePieceClick);
        });
        
        // Rola a tela até a mensagem de forma suave
        setTimeout(() => {
            mensagemSecreta.scrollIntoView({ behavior: 'smooth' });
        }, 300);
    }
}

window.addEventListener('resize', renderPuzzle);

renderPuzzle();