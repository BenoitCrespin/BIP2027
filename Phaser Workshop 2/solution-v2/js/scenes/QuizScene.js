//  The main scene: shows the questions one after the other.
//  Version 2: shuffled questions and answers, a timer, feedback and sounds.

//  Number of seconds to answer each question
var TIME_PER_QUESTION = 10;

class QuizScene extends Phaser.Scene
{
    constructor ()
    {
        super('QuizScene');
    }

    preload ()
    {
        this.load.audio('correct', 'assets/sounds/correct.wav');
        this.load.audio('wrong', 'assets/sounds/wrong.wav');
    }

    create ()
    {
        this.questionIndex = 0;
        this.score = 0;
        this.questionObjects = [];

        //  Shuffle the questions. Shuffle() changes the array it is given,
        //  so we shuffle a copy (slice()) and keep QUESTIONS unchanged.
        this.questions = Phaser.Utils.Array.Shuffle(QUESTIONS.slice());

        this.showQuestion();
    }

    showQuestion ()
    {
        this.questionObjects.forEach(function (object) {
            object.destroy();
        });
        this.questionObjects = [];

        var q = this.questions[this.questionIndex];

        var counter = this.add.text(400, 40, 'Question ' + (this.questionIndex + 1) + ' / ' + this.questions.length, {
            fontSize: '24px',
            color: '#aaaaaa'
        });
        counter.setOrigin(0.5);
        this.questionObjects.push(counter);

        var questionText = this.add.text(400, 130, q.question, {
            fontSize: '32px',
            color: '#ffffff',
            align: 'center',
            wordWrap: { width: 700 }
        });
        questionText.setOrigin(0.5);
        this.questionObjects.push(questionText);

        //  Shuffle the answers. After shuffling, the index of the right answer
        //  changes, so each answer remembers whether it is the right one.
        var answers = q.answers.map(function (text, i) {
            return { text: text, isCorrect: (i === q.correct) };
        });
        Phaser.Utils.Array.Shuffle(answers);

        this.buttons = [];
        for (var i = 0; i < answers.length; i++)
        {
            this.createAnswerButton(answers[i], 290 + i * 80);
        }

        //  The message shown after answering ("Correct!", "Wrong!", "Time's up!")
        this.message = this.add.text(400, 225, '', { fontSize: '28px', color: '#ffffff' });
        this.message.setOrigin(0.5);
        this.questionObjects.push(this.message);

        //  The timer: a text, and an event called every second
        this.timeLeft = TIME_PER_QUESTION;
        this.timerText = this.add.text(780, 20, '' + this.timeLeft, { fontSize: '32px', color: '#ffffff' });
        this.timerText.setOrigin(1, 0);
        this.questionObjects.push(this.timerText);

        this.timerEvent = this.time.addEvent({
            delay: 1000,
            callback: this.tick,
            callbackScope: this,
            loop: true
        });
    }

    createAnswerButton (answer, y)
    {
        var background = this.add.rectangle(400, y, 500, 60, 0x3355aa);
        var text = this.add.text(400, y, answer.text, { fontSize: '26px', color: '#ffffff' });
        text.setOrigin(0.5);

        this.questionObjects.push(background, text);

        var button = { background: background, text: text, isCorrect: answer.isCorrect };
        this.buttons.push(button);

        background.setInteractive({ useHandCursor: true });

        background.on('pointerover', function () {
            background.setFillStyle(0x4f75d1);
        });
        background.on('pointerout', function () {
            background.setFillStyle(0x3355aa);
        });

        background.on('pointerdown', function () {
            this.checkAnswer(button);
        }, this);
    }

    tick ()
    {
        this.timeLeft--;
        this.timerText.setText('' + this.timeLeft);

        //  The last 3 seconds in red
        if (this.timeLeft <= 3)
        {
            this.timerText.setColor('#ff5544');
        }

        if (this.timeLeft === 0)
        {
            //  No button clicked: counts as a wrong answer
            this.checkAnswer(null);
        }
    }

    checkAnswer (clicked)
    {
        //  Stop the timer
        this.timerEvent.remove();

        //  Disable every button and show the right answer in green
        this.buttons.forEach(function (button) {
            button.background.disableInteractive();
            if (button.isCorrect)
            {
                button.background.setFillStyle(0x2e9e4f);
            }
        });

        if (clicked === null)
        {
            this.message.setText("Time's up!");
            this.message.setColor('#ff5544');
            this.sound.play('wrong');
            this.cameras.main.shake(200, 0.01);
        }
        else if (clicked.isCorrect)
        {
            this.score++;
            this.message.setText('Correct!');
            this.message.setColor('#55dd77');
            this.sound.play('correct');

            //  The clicked button grows a little then comes back to its size
            this.tweens.add({
                targets: [clicked.background, clicked.text],
                scale: 1.1,
                duration: 120,
                yoyo: true
            });
        }
        else
        {
            clicked.background.setFillStyle(0xc0392b);
            this.message.setText('Wrong!');
            this.message.setColor('#ff5544');
            this.sound.play('wrong');
            this.cameras.main.shake(200, 0.01);
        }

        this.time.delayedCall(1500, function () {
            this.questionIndex++;

            if (this.questionIndex < this.questions.length)
            {
                this.showQuestion();
            }
            else
            {
                this.scene.start('EndScene', { score: this.score, total: this.questions.length });
            }
        }, [], this);
    }
}
