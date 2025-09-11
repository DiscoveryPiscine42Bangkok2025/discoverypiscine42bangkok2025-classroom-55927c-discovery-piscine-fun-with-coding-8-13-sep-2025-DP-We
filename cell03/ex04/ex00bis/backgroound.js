$(document).ready(function () {
  let currentScale = 1;

  function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  $('#magicButton').click(function () {
    $('body').css('background-color', getRandomColor());

    currentScale += 0.1;
    if (currentScale <= 2) {
      $(this).css('transform', `scale(${currentScale})`);
    }
  });
});
