import React, { Component } from "react";

// Interface pour typer le state
interface CounterState {
  count: number;
}

// Composant de classe avec state typé
class Counter extends Component<{}, CounterState> {
  // Initialisation du state
  state: CounterState = {
    count: 0,
  };

  // Méthode pour incrémenter le compteur
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
