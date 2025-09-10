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

    static startGame(param: { secretWord: string; trials: number }): Hangman {
        const secretWord = param.secretWord === null ? "" : param.secretWord;
        const trials = param.trials < 0 ? 0 : param.trials;
        return new Hangman(secretWord, trials, []);
    }

    tryTo(guess: Guess): Hangman {
        if(this.isOver())
            return this;
        if(this.hasTheTryMoreThanOneLetter(guess)) {
            return this.buildHangmanGameWithMultipleLettersNotAllowedError();
        }
        if(this.isInvalidCharacter(guess)) {
            return this.buildHangmanGameWithInvalidCharacterError();
        }
        return this.buildHangmanGameWithNewState(guess);
    }

    isOver(): boolean {
        return  this.isMisconfigured() ||
                this.isTrialsOver() ||
                this.isSecretWordRevealed();
    }

    result(): GameResult {
        if(this.isTrialsOver())
            return GameResult.PlayerLoses;
        else if(this.isSecretWordRevealed())
            return GameResult.PlayerWins;
        else
            return GameResult.Ongoing;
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
         if (this.isZeroOrNegativeTrialsNumber()){
             this.gameError = GameError.TrialsMustBePositive;
             return true;
         }
         else if(this.isSecretWordEmpty()) {
             this.gameError = GameError.SecretWordMustHaveAtLeastOneLetter;
             return true;
         }
         return false;
    }

    problem(): GameError {
        return this.gameError;
    }

    private buildHangmanGameWithInvalidCharacterError(): Hangman {
        const newGame = new Hangman(this.secretWord, this.trials, this.usedLetters);
        newGame.gameError = GameError.InvalidCharacter;
        return newGame;
    }

    private isInvalidCharacter(guess: Guess): boolean {
        return !/^[a-zA-Z]$/.test(guess.letter);
    }

    private buildHangmanGameWithMultipleLettersNotAllowedError(): Hangman {
        const newGame = new Hangman(this.secretWord, this.trials, this.usedLetters);
        newGame.gameError = GameError.MultipleLettersNotAllowed;
        return newGame;
    }

    private buildHangmanGameWithNewState(guess: Guess): Hangman {
        this.usedLetters.push(guess);
        return new Hangman(this.secretWord, this.trials - 1, this.usedLetters);
    }

    private isSecretWordRevealed(): boolean {
        return this.revealedSecret() === this.secretWord;
    }

    private isTrialsOver(): boolean {
        return this.trials == 0;
    }

    private isSecretWordEmpty(): boolean {
        return this.secretWord.length === 0;
    }

    private isZeroOrNegativeTrialsNumber(): boolean {
        return this.trials <= 0;
    }

    private hasTheTryMoreThanOneLetter(guess: Guess): boolean {
        return guess.letter.length !== 1;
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
    static InvalidCharacter = new GameError();
}