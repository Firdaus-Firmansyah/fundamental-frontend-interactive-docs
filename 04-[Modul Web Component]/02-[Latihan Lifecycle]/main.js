import './awesome-component.js';

let awesomeComponentEl = document.querySelector('awesome-component');

const changeColorButton = document.querySelector('#changeColor');
const changeSizeButton = document.querySelector('#changeSize');
const removeElementButton = document.querySelector('#removeElement');

changeColorButton.onclick = () => {
  // Ubah/Tambahkan nilai attribute `color`
  awesomeComponentEl.setAttribute('color', 'lightblue');
};

changeSizeButton.onclick = () => {
  // Ubah/Tambahkan nilai attribute `size`
  awesomeComponentEl.setAttribute('size', '250');
};

removeElementButton.onclick = () => {
  // Hapus elemen dari DOM
  awesomeComponentEl.remove();
};
