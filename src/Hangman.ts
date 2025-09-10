export class Hangman {
    public readonly secretWord;
    public readonly trials;
    private readonly usedLetters: Guess[];
    private gameError: GameError = GameError.NoGameErrors;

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

    tryTo(guess: Guess): Hangman {
        if(this.isOver())
            return this;

        if(guess.letter.length !== 1) {
            const newGame = new Hangman(this.secretWord, this.trials, this.usedLetters);
            newGame.gameError = GameError.MultipleLettersNotAllowed;
            return newGame;
        }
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

    revealedSecret(): string {
        return this.secretWord
              .split("")
              .map(secretWordletter => this.usedLetters.some(usedLetter => usedLetter.letter === secretWordletter)
                  ? secretWordletter
                  : "_")
              .join("");
    }

    isMisconfigured(): boolean {
         if (this.trials <= 0){
             this.gameError = GameError.TrialsMustBePositive;
             return true;
         }
         else if(this.secretWord.length === 0) {
             this.gameError = GameError.SecretWordMustHaveAtLeastOneLetter;
             return true;
         }
         return false;
    }

    problem(): GameError {
        return this.gameError;
    }

    private isSecretWordRevealed() {
        return this.revealedSecret() === this.secretWord;
    }

    private isTrialsOver() {
        return this.trials == 0;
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
    static MultipleLettersNotAllowed = new GameError();
}