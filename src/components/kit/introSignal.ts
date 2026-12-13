type Callback = () => void;

class IntroSignal {
  private claimed = false;
  private revealed = false;
  private callbacks: Set<Callback> = new Set();

  claim() {
    this.claimed = true;
  }

  isClaimed() {
    return this.claimed;
  }

  isRevealed() {
    return this.revealed;
  }

  reveal() {
    this.revealed = true;
    this.callbacks.forEach((cb) => cb());
  }

  onReveal(cb: Callback) {
    if (this.revealed) {
      cb();
    } else {
      this.callbacks.add(cb);
    }
    return () => {
      this.callbacks.delete(cb);
    };
  }
}

export const introSignal = new IntroSignal();
