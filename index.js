var game1input1 = document.getElementById("game1input1");
var game1button1 = document.getElementById("game1button1");
var game1div3 = document.getElementById("game1div3");
var game1div4 = document.getElementById("game1div4");
var game1div5 = document.getElementById("game1div5");
var game1div6 = document.getElementById("game1div6");
var testtime = 0;
var goalNumber;

function beginGame1(){
    goalNumber = Math.floor(Math.random() * 100) + 1;
    testtime = 0
    game1div5.innerText = "已尝试次数：" + testtime;
    game1input1.classList.remove("disappear");
    game1button1.classList.remove("disappear");
    game1div4.classList.remove("disappear");
    game1div3.innerText = "";
    game1div6.innerText = 0;
    game1div7.innerText = 101;
}
function submitNumber() {
    if (!game1input1.value || isNaN(game1input1.value)) {
        alert('请输入一个有效的数字');
        return;
    }

    var guessedNumber = parseInt(game1input1.value, 10);
    if (guessedNumber == goalNumber) {
        game1div3.innerText = "恭喜你，猜对了";
    } else {
        testtime++;
        if (guessedNumber < goalNumber) {
            game1div3.innerText = "太小了";
        }
        if (guessedNumber > goalNumber) {
            game1div3.innerText = "太大了";
        }
        game1div5.innerText = "已尝试次数：" + testtime;
        updateRange(guessedNumber);
    }
    game1input1.value = "";
}
function updateRange(guess = null) {
    if (guess !== null && guess < goalNumber) {
        game1div6.innerText = guess > parseInt(game1div6.innerText, 10) ? guess : game1div6.innerText;
    }
    if (guess !== null && guess > goalNumber) {
        game1div7.innerText = guess < parseInt(game1div7.innerText, 10) ? guess : game1div7.innerText;
    }
}