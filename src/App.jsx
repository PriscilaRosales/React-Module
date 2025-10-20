import Greeting from "./components/Greetings";
import WelcomeMessage from "./components/WelcomeMessage";
import UserProfile from "./components/UserProfile";
import TaskList from "./components/TaskList";
import Input from "./components/Input";
import Button from "./components/Button";
import Card from "./components/Card";
import LoginForm from "./components/LoginForm";


function App() {
  return (
    <div>
      <Greeting />
      <WelcomeMessage />
      <UserProfile />
      <TaskList />

      <Card>
        <h3 style={{ textAlign: "center" }}>Iniciar sesión</h3>
        <Input type="email" placeholder="Correo electrónico" />
        <Input type="password" placeholder="Contraseña" />
        <Button label="Entrar" color="#007bff" />
      </Card>
    </div>
  );
}

export default App;
