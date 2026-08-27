import './my-paragraph.js';

let myParagraphEl = document.querySelector('my-paragraph');

const changeColorButton = document.querySelector('#changeColor');
const changeSizeButton = document.querySelector('#changeSize');

changeColorButton.onclick = () => {
  myParagraphEl.setAttribute('color', 'coral');
};

changeSizeButton.onclick = () => {
  myParagraphEl.setAttribute('size', '32');
};
