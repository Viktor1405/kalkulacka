
import './App.css';
import CalculatorForm from "./calculator/CalculatorForm";

  const title = "React calculator";

const App = () => {

    return (
        <div className="App">
            <h1>{title}</h1>
            <CalculatorForm />
        </div>
    );
}

export default App;
