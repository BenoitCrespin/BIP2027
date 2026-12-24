//  The questions of the quiz, about the first tutorial: "Making your first Phaser game".
//  Each question has a text, exactly 4 answers,
//  and the index of the right answer (0 = first answer, 3 = last answer).
//  Keep the answers short (about 30 characters at most) so that they fit in the buttons.

var QUESTIONS = [
    {
        question: 'In which scene function are the images loaded?',
        answers: ['create', 'preload', 'update', 'init'],
        correct: 1
    },
    {
        question: 'How often is the update function called?',
        answers: ['Once, at the start', 'Only when a key is pressed', 'About 60 times per second', 'Once per second'],
        correct: 2
    },
    {
        question: 'What is the size of one frame of the dude sprite sheet?',
        answers: ['32 x 48 pixels', '48 x 32 pixels', '32 x 32 pixels', '64 x 64 pixels'],
        correct: 0
    },
    {
        question: 'Which group do the platforms belong to, since they never move?',
        answers: ['A dynamic group', 'A container', 'A tilemap', 'A static group'],
        correct: 3
    },
    {
        question: 'After scaling the ground with setScale(2), which method must be called?',
        answers: ['refreshBody()', 'setOrigin()', 'enableBody()', 'resize()'],
        correct: 0
    },
    {
        question: 'Which line makes the player land on the platforms?',
        answers: ['physics.add.overlap(...)', 'physics.add.collider(...)', 'player.setBounce(...)', 'player.setGravityY(...)'],
        correct: 1
    },
    {
        question: 'Which condition lets the player jump only when standing on something?',
        answers: ['player.y > 450', 'cursors.down.isDown', 'player.body.touching.down', 'player.body.onFloor = false'],
        correct: 2
    },
    {
        question: 'Why is an overlap used for the stars, and not a collider?',
        answers: ['Stars are static', 'Overlaps are faster to type', 'Colliders need images', 'We only need to detect a touch'],
        correct: 3
    }
];
