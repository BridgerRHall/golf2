class ProgramState {
  state = "INTRO";

  getState() {
    return this.state;
  }

  listeners = [];

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener); //returns unsubscribe function
  }

  notifyListeners() {
    this.listeners.forEach((listener) => listener(this.state));
  }

  transitions = {
    INTRO: {
      goMain: function () {
        console.log("going to main");
        this.changeState("MAIN");
      },
    },
    MAIN: {
      goSetupMatch: function () {
        console.log("going to setupmatch");
        this.changeState("SETUPMATCH");
      },
      goSettings: function () {
        console.log("going to setting");
        this.changeState("SETTINGS");
      },
    },
    SETUPMATCH: {
      goMain: function () {
        console.log("going to main");
        this.changeState("MAIN");
      },
      goPlay: function () {
        console.log("going to play");
        this.changeState("PLAY");
      },
    },
    PLAY: {
      goGameOver: function () {
        console.log("going to gameover");
        this.changeState("GAMEOVER");
      },
    },
    GAMEOVER: {
      goMain: function () {
        console.log("going to main");
        this.changeState("MAIN");
      },
      goPlay: function () {
        console.log("going to play");
        this.changeState("PLAY");
      },
    },
    SETTINGS: {
      goMain: function () {
        console.log("going to main");
        this.changeState("MAIN");
      },
    },
  };
  dispatch(actionName, ...payload) {
    const action = this.transitions[this.state][actionName];
    if (action) {
      console.log("applying action");
      action.apply(this, ...payload);
    }
  }
  changeState(newState) {
    if (Object.keys(this.transitions).includes(newState)) {
      console.log();
      this.state = newState;
    }
  }
}

const appStateMachine = new ProgramState();
export default appStateMachine;

// console.log(newProg.state);
// newProg.dispatch("goMain");
// console.log(newProg.state);
// newProg.dispatch("goSettings");
// console.log(newProg.state);
// newProg.dispatch("goMain");
// console.log(newProg.state);
// newProg.dispatch("goSetupMatch");
// console.log(newProg.state);
// newProg.dispatch("goPlay");
// console.log(newProg.state);
// newProg.dispatch("goGameOver");
// console.log(newProg.state);
// newProg.dispatch("goPlay");
// console.log(newProg.state);
// newProg.dispatch("goGameOver");
// console.log(newProg.state);
// newProg.dispatch("goMain");
// console.log(newProg.state);
