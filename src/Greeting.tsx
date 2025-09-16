import React from "react";

// Définition du type des props
interface GreetingProps {
  name: string; // Le composant attend une prop 'name' qui est une chaîne
}

// Composant fonctionnel avec typage des props
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
