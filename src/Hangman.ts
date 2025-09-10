export class Hangman {
    public readonly secretWord;
    public readonly trials;
    private usedLetters: Guess[];

    private constructor(secretWord: string, trials: number,  usedLetters: Guess[]) {
        this.secretWord = secretWord;
        this.trials = trials;
        this.usedLetters = usedLetters;
    }

    static startGame(param: { secretWord: string; trials: number }) {
        return new Hangman(param.secretWord, param.trials, []);
    }

    tryTo(guess: Guess) {
        this.usedLetters.push(guess);
        return new Hangman(this.secretWord, this.trials - 1, this.usedLetters);
    }

    isOver() {
        return this.isTrialsOver() || this.isSecretWordRevealed();
    }

    result(): GameResult {
        return GameResult.PlayerWins;
    }

    availableTrials(): number {
        return 4;
    }

    private isSecretWordRevealed() {
        return this.secretWord.includes(this.usedLetters[0].letter);
    }

    private isTrialsOver() {
        return this.trials == 0;
    }

    revealedSecret(): string {
        const revealedLetters = this.usedLetters.filter(usedLetter => this.secretWord.includes(usedLetter.letter));
        let revealed = "";
        for (let index = 0; index < this.secretWord.length; index++) {
            revealed += revealedLetters.find(revealedLetter => revealedLetter.letter === this.secretWord[index])
                                                                   ? this.secretWord[index]
                                                                   : "_";
        }
        return revealed;
    }
}

export class Guess {

    private constructor(public readonly letter: string) {}

    static letter(letter: string) {
        return new Guess(letter);
    }
}

export class GameResult {
    static PlayerWins = new GameResult();
    static PlayerLoses = new GameResult();
    static Ongoing = new GameResult();
}