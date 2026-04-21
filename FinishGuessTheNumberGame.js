class Guesser {
  constructor(number, lives) {
    this.number = number;
    this.lives = lives;
  }

  guess(n) {
    if (this.lives <= 0) {
      throw new Error('already dead')
    } else if (n === this.number) {
      console.log('Alena')
      return true
    }
    this.lives--
    return false;
  }
}

class Guesser {
  constructor(number, lives) {
    this.number = number;
    this.lives = lives;
  }

  guess(n) {
    if (!this.lives) throw Error
    this.lives--
    return n === this.number
  }
}

const guess = new Guesser(2, 2);
console.log(guess.guess(2));
// console.log(guess.guess(3));
// console.log(guess.guess(3));
// console.log(guess.guess(2));