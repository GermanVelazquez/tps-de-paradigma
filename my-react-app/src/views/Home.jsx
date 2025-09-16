import React from "react";
import Button from "../components/Button";
import Card from "../components/Card";

const Home = () => {
  return (
    <div>
      <Card title="Bienvenido">
        <p>Esta es la vista principal de la app.</p>
        <Button onClick={() => alert("¡Hola!")}>Click aquí</Button>
      </Card>
    </div>
  );
};

export default Home;
