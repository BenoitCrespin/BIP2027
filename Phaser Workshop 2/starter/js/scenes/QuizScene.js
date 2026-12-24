//  The main scene: shows the questions one after the other.

class QuizScene extends Phaser.Scene
{
    constructor ()
    {
        //  The name used to start this scene: this.scene.start('QuizScene')
        super('QuizScene');
    }

    create ()
    {
        //  create() is called again each time the scene starts,
        //  so this is where we reset the game
        this.questionIndex = 0;
        this.score = 0;

        //  Every object displayed for the current question,
        //  so that we can remove them before showing the next one
        this.questionObjects = [];

        this.showQuestion();
    }

    showQuestion ()
    {
        //  Remove the objects of the previous question
        this.questionObjects.forEach(function (object) {
            object.destroy();
        });
        this.questionObjects = [];

        var q = QUESTIONS[this.questionIndex];

        //  "Question 1 / 5"
        var counter = this.add.text(400, 60, 'Question ' + (this.questionIndex + 1) + ' / ' + QUESTIONS.length, {
            fontSize: '24px',
            color: '#aaaaaa'
        });
        counter.setOrigin(0.5);
        this.questionObjects.push(counter);

        //  The question itself. wordWrap breaks long questions into several lines.
        var questionText = this.add.text(400, 160, q.question, {
            fontSize: '32px',
            color: '#ffffff',
            align: 'center',
            wordWrap: { width: 700 }
        });
        questionText.setOrigin(0.5);
        this.questionObjects.push(questionText);

        //  The 4 answers, one below the other
        this.buttons = [];
        for (var i = 0; i < q.answers.length; i++)
        {
            this.createAnswerButton(i, 280 + i * 80, q.answers[i]);
        }
    }

    createAnswerButton (index, y, label)
    {
        //  A button is a rectangle with a text on top of it
        var background = this.add.rectangle(400, y, 500, 60, 0x3355aa);
        var text = this.add.text(400, y, label, { fontSize: '26px', color: '#ffffff' });
        text.setOrigin(0.5);

        this.questionObjects.push(background, text);
        this.buttons.push(background);

        //  Make the rectangle clickable
        background.setInteractive({ useHandCursor: true });

        //  Lighter colour when the mouse is over it
        background.on('pointerover', function () {
            background.setFillStyle(0x4f75d1);
        });
        background.on('pointerout', function () {
            background.setFillStyle(0x3355aa);
        });

        background.on('pointerdown', function () {
            this.checkAnswer(index);
        }, this);
    }

    checkAnswer (index)
    {
        var q = QUESTIONS[this.questionIndex];

        //  Disable every button: the player can't answer twice
        this.buttons.forEach(function (button) {
            button.disableInteractive();
        });

        //  Right answer in green; if the player was wrong, their answer in red
        this.buttons[q.correct].setFillStyle(0x2e9e4f);

        if (index === q.correct)
        {
            this.score++;
        }
        else
        {
            this.buttons[index].setFillStyle(0xc0392b);
        }

        //  Wait 1 second, then go to the next question or to the end screen
        this.time.delayedCall(1000, function () {
            this.questionIndex++;

            if (this.questionIndex < QUESTIONS.length)
            {
                this.showQuestion();
            }
            else
            {
                //  The second parameter is passed to the init() function of EndScene
                this.scene.start('EndScene', { score: this.score, total: QUESTIONS.length });
            }
        }, [], this);
    }
}
