//  The end screen: shows the score, the best score, and lets the player play again.

//  The name under which the best score is saved in the browser
var BEST_SCORE_KEY = 'phaserQuizBestScore';

class EndScene extends Phaser.Scene
{
    constructor ()
    {
        super('EndScene');
    }

    init (data)
    {
        this.score = data.score;
        this.total = data.total;
    }

    create ()
    {
        //  localStorage keeps data in the browser, even after closing the page.
        //  getItem returns a text, or null if nothing was saved yet.
        var best = Number(localStorage.getItem(BEST_SCORE_KEY)) || 0;
        var newBest = this.score > best;

        if (newBest)
        {
            best = this.score;
            localStorage.setItem(BEST_SCORE_KEY, best);
        }

        var title = this.add.text(400, 150, 'Finished!', { fontSize: '48px', color: '#ffffff' });
        title.setOrigin(0.5);

        var result = this.add.text(400, 240, 'Score: ' + this.score + ' / ' + this.total, { fontSize: '36px', color: '#ffdd55' });
        result.setOrigin(0.5);

        var bestText = this.add.text(400, 300, newBest ? 'New best score!' : 'Best score: ' + best, { fontSize: '26px', color: '#aaaaaa' });
        bestText.setOrigin(0.5);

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
