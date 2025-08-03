// Get DOM elements
const colorInput = document.getElementById('color-input');
const textInput = document.getElementById('text-input');
const changeBgBtn = document.getElementById('change-bg-btn');
const updateTextBtn = document.getElementById('update-text-btn');
const outputDiv = document.getElementById('output-div');

// Change background color
changeBgBtn.addEventListener('click', () => {
  const color = colorInput.value.trim();

  // Create a temporary element to test valid CSS color
  const testEl = document.createElement('div');
  testEl.style.backgroundColor = color;

  if (testEl.style.backgroundColor === '') {
    alert('Invalid color name!');
  } else {
    outputDiv.style.backgroundColor = color;
  }
});

// Update text content
updateTextBtn.addEventListener('click', () => {
  const text = textInput.value.trim();

  if (text === '') {
    alert('Please enter some text!');
  } else {
    outputDiv.textContent = text;
  }
});
