import NumberInput from "../NumberInput";
import Select from "react-select";
import Result from "../Result";
import React, { useState } from 'react';
import { operations, calculator } from '../utils/calculator';

function CalculatorForm() {
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);
    const [operation, setOperation] = useState(operations[0]);
    const [result, setResult] = useState(0);

    const handleSubmit = (event) => {
        event.preventDefault();
        const numberA = parseFloat(a);
        const numberB = parseFloat(b);
        const result = calculator(numberA, numberB, operation.value);
        setResult(result);
    };

    return (
        <div>
            <form className="CalculatorForm" onSubmit={handleSubmit} >
                <NumberInput name="a" label="First number:" onChange={e => setA(e.target.value)} />
                <NumberInput name="b" label="Second number:" onChange={e => setB(e.target.value)} />
                <Select options={operations} value={operation} onChange={setOperation} />
                <input type="submit" value="Spočítaj" />
            </form>
            <Result value={result} />
        </div>
    );
}

export default CalculatorForm;