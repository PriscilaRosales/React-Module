import Card from "./Card";
import Input from "./Input";
import Button from "./Button";

function LoginForm() {
  return (
    <Card>
      <h2 style={{ marginBottom: "12px", textAlign: "center" }}>Login</h2>
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Contraseña" />
      <Button label="Iniciar sesión" variant="primary"/>
    </Card>
  );
}

export default LoginForm;
