//  The title screen: the name of the game, the rules, and a "Start" button.

class MenuScene extends Phaser.Scene
{
    constructor ()
    {
        super('MenuScene');
    }

    create ()
    {
        var title = this.add.text(400, 130, 'Phaser Quiz', { fontSize: '64px', color: '#ffdd55' });
        title.setOrigin(0.5);

        var rules = this.add.text(400, 270,
            'Answer ' + QUESTIONS.length + ' questions about Phaser.\n' +
            'Click on the right answer before the time runs out:\n' +
            'you have 10 seconds per question.', {
            fontSize: '22px',
            color: '#ffffff',
            align: 'center',
            lineSpacing: 10
        });
        rules.setOrigin(0.5);

        //  "Start" button: a rectangle with a text, as in the other scenes
        var background = this.add.rectangle(400, 440, 300, 70, 0x3355aa);
        var label = this.add.text(400, 440, 'Start', { fontSize: '30px', color: '#ffffff' });
        label.setOrigin(0.5);

        background.setInteractive({ useHandCursor: true });

        background.on('pointerover', function () {
            background.setFillStyle(0x4f75d1);
        });
        background.on('pointerout', function () {
            background.setFillStyle(0x3355aa);
        });

        background.on('pointerdown', function () {
            this.scene.start('QuizScene');
        }, this);
    }
}
