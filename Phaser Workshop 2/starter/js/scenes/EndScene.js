//  The end screen: shows the score and lets the player play again.

class EndScene extends Phaser.Scene
{
    constructor ()
    {
        super('EndScene');
    }

    //  init() is called before create(), with the data given to this.scene.start()
    init (data)
    {
        this.score = data.score;
        this.total = data.total;
    }

    create ()
    {
        var title = this.add.text(400, 200, 'Finished!', { fontSize: '48px', color: '#ffffff' });
        title.setOrigin(0.5);

        var result = this.add.text(400, 290, 'Score: ' + this.score + ' / ' + this.total, { fontSize: '36px', color: '#ffdd55' });
        result.setOrigin(0.5);

        //  "Play again" button: a rectangle with a text, as in QuizScene
        var background = this.add.rectangle(400, 420, 300, 70, 0x3355aa);
        var label = this.add.text(400, 420, 'Play again', { fontSize: '30px', color: '#ffffff' });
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
