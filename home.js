document.querySelectorAll('.home-logo').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
  });
});

document.querySelectorAll('.company-logo').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
  });
});

document.querySelectorAll('.work-logo').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
  });
});

document.querySelectorAll('.cart-logo').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
  });
});

const buttons = document.querySelectorAll(
  '.home-logo, .company-logo, .work-logo, .cart-logo'
);

buttons.forEach(button => {
  button.addEventListener('click', () => {

    buttons.forEach(item => {
      item.classList.remove('active');
    });

    button.classList.add('active');

  });
});