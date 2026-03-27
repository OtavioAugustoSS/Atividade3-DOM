document.addEventListener('DOMContentLoaded', () => {
    let counter = 0;
    const counterValue = document.getElementById('counter-value');
    const btnIncrement = document.getElementById('btn-increment');
    const btnDecrement = document.getElementById('btn-decrement');
    counterValue.textContent = counter;

    btnIncrement.addEventListener('click', () => {
        counter++;
        counterValue.textContent = counter;
    });

    btnDecrement.addEventListener('click', () => {
        if (counter > 0) {
            counter--;
            counterValue.textContent = counter;
        } else {
            alert('O contador já está em zero!');
        }
    });

    const textInput = document.getElementById('text-input');
    const charCount = document.getElementById('char-count');
    const paragraphsContainer = document.getElementById('paragraphs-container');

    textInput.addEventListener('input', () => {
        const textWithoutSpaces = textInput.value.replace(/\s/g, '');
        charCount.textContent = `${textWithoutSpaces.length} caracteres`;
    });

    textInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            const text = textInput.value;
            if (text.trim() !== '') {
                const p = document.createElement('p');
                p.textContent = text;
                paragraphsContainer.appendChild(p);
                
                textInput.value = '';
                charCount.textContent = '0 caracteres';
            }
        }
    });

    let itemCount = 0;
    const listTypeSelect = document.getElementById('list-type');
    const btnAddList = document.getElementById('btn-add-list');
    const listContainer = document.getElementById('list-container');

    btnAddList.addEventListener('click', () => {
        let listElement = listContainer.querySelector('ul, ol');
        const selectedType = listTypeSelect.value; 

        if (!listElement) {
            listElement = document.createElement(selectedType);
            listContainer.appendChild(listElement);
        } else if (listElement.tagName.toLowerCase() !== selectedType) {
            const newListElement = document.createElement(selectedType);
            newListElement.innerHTML = listElement.innerHTML;
            listContainer.replaceChild(newListElement, listElement);
            listElement = newListElement;
        }

        itemCount++;
        const li = document.createElement('li');
        li.textContent = `Item ${itemCount}`;
        listElement.appendChild(li);
    });

    listTypeSelect.addEventListener('change', () => {
        const listElement = listContainer.querySelector('ul, ol');
        const selectedType = listTypeSelect.value;
        if (listElement && listElement.tagName.toLowerCase() !== selectedType) {
            const newListElement = document.createElement(selectedType);
            newListElement.innerHTML = listElement.innerHTML;
            listContainer.replaceChild(newListElement, listElement);
        }
    });

    const btnReset = document.getElementById('btn-reset');
    
    btnReset.addEventListener('click', () => {
        counter = 0;
        counterValue.textContent = counter;

        textInput.value = '';
        charCount.textContent = '0 caracteres';
        paragraphsContainer.innerHTML = '';
        listContainer.innerHTML = '';
        itemCount = 0;
        listTypeSelect.value = 'ul';
    });
});
