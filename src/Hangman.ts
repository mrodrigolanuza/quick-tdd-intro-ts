export class Hangman {

    private constructor(public readonly secretWord: string, public readonly trials: number) {
    }

    static startGame(param: { secretWord: string; trials: number }) {
        return new Hangman(param.secretWord, param.trials);
    }

    tryTo(guess: Guess) {
        return new Hangman(this.secretWord, this.trials - 1);
    }

    isOver() {
        return this.trials == 0;
    }
}

export class Guess {

    private constructor(public readonly letter: string) {
    }

    static letter(letter: string) {
        return new Guess(letter);
    }
}