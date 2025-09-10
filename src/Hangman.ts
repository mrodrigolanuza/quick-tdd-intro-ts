export class Hangman {
    public readonly secretWord;
    public readonly trials;
    private usedLetters: Guess[];
    private gameError: GameError;

    private constructor(secretWord: string, trials: number,  usedLetters: Guess[]) {
        this.secretWord = secretWord;
        this.trials = trials;
        this.usedLetters = usedLetters;
    }

    static startGame(param: { secretWord: string; trials: number }) {

        const secretWord = param.secretWord === null ? "" : param.secretWord;
        const trials = param.trials < 0 ? 0 : param.trials;
        return new Hangman(secretWord, trials, []);
    }

    tryTo(guess: Guess) {
        this.usedLetters.push(guess);
        return new Hangman(this.secretWord, this.trials - 1, this.usedLetters);
    }

    isOver() {
        return  this.isMisconfigured() ||
                this.isTrialsOver() ||
                this.isSecretWordRevealed();
    }

    result(): GameResult {
        return GameResult.PlayerWins;
    }

    availableTrials(): number {
        return this.trials;
    }

    private isSecretWordRevealed() {
        return this.secretWord.includes(this.usedLetters[0].letter);
    }

    private isTrialsOver() {
        return this.trials == 0;
    }

    revealedSecret(): string {
        return this.secretWord
              .split("")
              .map(secretWordletter => this.usedLetters.some(usedLetter => usedLetter.letter === secretWordletter)
                  ? secretWordletter
                  : "_")
              .join("");
    }

    isMisconfigured(): boolean {
        return this.problem() != GameError.NoGameErrors;
    }

    problem(): GameError {
        if (this.trials <= 0)
        {
            this.gameError = GameError.TrialsMustBePositive;
            return this.gameError;
        }

        if(this.secretWord.length === 0) {
            this.gameError = GameError.SecretWordMustHaveAtLeastOneLetter;
            return this.gameError;
        }

        return GameError.NoGameErrors;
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

export class GameError {
    static NoGameErrors = new GameError();
    static TrialsMustBePositive = new GameError();
    static SecretWordMustHaveAtLeastOneLetter = new GameError();
}