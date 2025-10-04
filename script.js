let secret_Number = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highestscore = 0;

const ShowdisplayMessage = function (message) {
    document.querySelector('.message').textContent = message;
};

document.querySelector('.check').addEventListener('click', function () {
    const guess = Number(document.querySelector('.guess').value);

});

document.querySelector('.again').addEventListener('click', function () {
    secret_Number = Math.trunc(Math.random() * 20) + 1;

    ShowdisplayMessage('Start guessing...');
    document.querySelector('.score').textContent = score;
    document.querySelector('.number').textContent = '?';
    document.querySelector('.guess').value = '';

    document.body.style.backgroundColor = '#3333';
    document.querySelector('.number').style.width = '150px';
});
