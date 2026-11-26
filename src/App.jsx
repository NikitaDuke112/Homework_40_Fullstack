import { ControlledForm } from './components/ControlledForm';
import './App.css'
import UncontrolledForm from './components/UncontrolledForm';
import ComponentWithUseEffect from './components/ComponentWithUseEffect';

function App() {
  return (
    <>
      <ControlledForm></ControlledForm>
      <UncontrolledForm></UncontrolledForm>
      <ComponentWithUseEffect></ComponentWithUseEffect>
    </>
  );
}

export default App
