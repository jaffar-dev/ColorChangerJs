// --- DOM ELEMENT SELECTORS ---
const body = document.querySelector("body");
const bgHexCodeSpanElement = document.querySelector("#bg-hex-code");
const btn = document.querySelector("#btn");
const infoContainer = document.querySelector('.bg-information-container');
const footer = document.querySelector('.site-footer');

function generateRandomHexColor() {
  const hexChars = '0123456789ABCDEF';
  let hexColor = '#';
  for (let i = 0; i < 6; i++) {
    hexColor += hexChars[Math.floor(Math.random() * 16)];
  }
  return hexColor;
}

function getContrastColor(hexColor) { 
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 128 ? '#000000' : '#FFFFFF';
}

function shadeHexColor(hex, percent) {
    let R = parseInt(hex.substring(1,3),16);
    let G = parseInt(hex.substring(3,5),16);
    let B = parseInt(hex.substring(5,7),16);

    R = parseInt(R * (100 + percent) / 100);
    G = parseInt(G * (100 + percent) / 100);
    B = parseInt(B * (100 + percent) / 100);

    R = (R<255)?R:255;  
    G = (G<255)?G:255;  
    B = (B<255)?B:255;  

    const RR = ((R.toString(16).length==1)?"0"+R.toString(16):R.toString(16));
    const GG = ((G.toString(16).length==1)?"0"+G.toString(16):G.toString(16));
    const BB = ((B.toString(16).length==1)?"0"+B.toString(16):B.toString(16));

    return "#"+RR+GG+BB;
}

function changeBackgroundColor() {
  const randomColor = generateRandomHexColor();
  const contrastColor = getContrastColor(randomColor);
  
  // Calculate dynamic button colors
  const buttonColor = shadeHexColor(randomColor, 20); // 20% lighter for the main button
  const buttonShadowColor = shadeHexColor(randomColor, -20); // 20% darker for the 3D edge

  // Apply all the styles
  body.style.backgroundColor = randomColor;
  body.style.color = contrastColor;
  footer.style.color = contrastColor;
  bgHexCodeSpanElement.innerText = randomColor;
  
  // Apply dynamic styles to the button
  btn.style.backgroundColor = buttonColor;
  btn.style.color = getContrastColor(buttonColor); // Ensure button text is readable
  btn.style.boxShadow = `0 4px 0 0 ${buttonShadowColor}`;
}

// --- EVENT LISTENERS ---
btn.addEventListener('click', changeBackgroundColor);
infoContainer.addEventListener('click', () => { /* ... no change here ... */
  const color = bgHexCodeSpanElement.innerText;
  navigator.clipboard.writeText(color).then(() => {
    bgHexCodeSpanElement.innerText = 'Copied!';
    setTimeout(() => {
      bgHexCodeSpanElement.innerText = color;
    }, 1000);
  }).catch(err => {
    console.error('Failed to copy text: ', err);
  });
});

// Set initial state on page load
changeBackgroundColor();
