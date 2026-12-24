//  The game configuration. This file is loaded last, once the scenes exist.

var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d2540',

    //  The list of scenes. The first one is started automatically.
    scene: [MenuScene, QuizScene, EndScene]
};

var game = new Phaser.Game(config);
