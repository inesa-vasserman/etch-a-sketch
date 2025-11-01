const mainDiv = document.getElementById('root'); //get html main element

const formContainer = document.createElement('div'); //small blocks
const errorMessage = document.getElementById('');
formContainer.className = 'input-box';

const label = document.createElement('label');
label.textContent = 'Enter the number of grid items';

const input = document.createElement('input');
input.type = 'text';

const button = document.createElement('button');
button.textContent = 'Submit';

formContainer.append(label, input, button);
document.body.appendChild(formContainer);


function createMultipleBlocks(expression) {
    mainDiv.innerHTML = '';
    expression = expression.replace(" ", "").replace("*", "x").toLowerCase();
    const splitedExpression = expression.split("x");
    const rows = Number(splitedExpression[0]);
    const cols = Number(splitedExpression[1]);

    if (isNaN(rows) || isNaN(cols) || rows <= 0 || cols <= 0 || rows > 40 || cols > 40) {
        // alert('Grid width or height must equal or less than 40');
        createMultipleBlocks("3x6");
        return;
    }

    const blockSizeWidth = mainDiv.clientWidth / cols;
    const blockSizeHeight = mainDiv.clientHeight / rows;

    for (let i = 0; i < rows * cols; i++) {
        const block = document.createElement('div');
        block.className = 'block';

        const p = document.createElement('p');
        p.textContent = `${i + 1}`;
        block.appendChild(p);

        block.style.width = `${blockSizeWidth}px`;
        block.style.height = `${blockSizeHeight}px`;
        block.style.border = '1px solid black';

        mainDiv.appendChild(block);
  }
}

createMultipleBlocks("3x6");

button.addEventListener('click', () => {
  createMultipleBlocks(input.value);
});

window.addEventListener('resize', () => {
  const current = input.value || "6x3";
  createMultipleBlocks(current);
});

document.addEventListener('mouseover', (e) => {
  if (e.target.classList.contains('block')) {
    e.target.style.transition = 'opacity 1s ease-in-out';
    e.target.style.opacity = '0';
    setTimeout(() => {
      e.target.style.opacity = '1';
    }, 600); 
  }
});

