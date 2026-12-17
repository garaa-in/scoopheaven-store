const boxViewer = document.querySelector('.box-viewer');
const boxOrbit = boxViewer.querySelector('.box-orbit');
const boxColours = document.querySelector('.box-colours');
let boxAngle = -28;
let boxTilt = -19;
let boxDrag;

function orientBox() {
  boxOrbit.style.setProperty('--angle', boxAngle + 'deg');
  boxOrbit.style.setProperty('--tilt', boxTilt + 'deg');
}

boxColours.addEventListener('click', event => {
  const button = event.target.closest('[data-box-colour]');
  if (!button) return;
  boxViewer.dataset.colour = button.dataset.boxColour;
  boxColours.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
});

const requestedColour = new URLSearchParams(location.search).get('box');
Array.from(boxColours.querySelectorAll('[data-box-colour]'))
  .find(button => button.dataset.boxColour === requestedColour)?.click();

boxViewer.querySelectorAll('[data-box-turn]').forEach(button => {
  button.addEventListener('click', () => {
    boxAngle += Number(button.dataset.boxTurn);
    orientBox();
  });
});

boxOrbit.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  boxOrbit.setPointerCapture(event.pointerId);
  boxDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, angle: boxAngle, tilt: boxTilt };
});

boxOrbit.addEventListener('pointermove', event => {
  if (boxDrag?.id !== event.pointerId) return;
  boxAngle = boxDrag.angle + (event.clientX - boxDrag.x) * .6;
  boxTilt = Math.max(-70, Math.min(5, boxDrag.tilt - (event.clientY - boxDrag.y) * .4));
  orientBox();
});

boxOrbit.addEventListener('lostpointercapture', () => {
  boxDrag = undefined;
});
