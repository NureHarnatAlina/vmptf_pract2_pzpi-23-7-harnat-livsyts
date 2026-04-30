import { useEffect, useState } from 'react';
import './App.css';
import Header from './components/Header';
import AnimalList from './components/AnimalList';
import AnimalFilter from './components/AnimalFilter';

function App() {
    const [animals, setAnimals] = useState([]);
    const [field, setField] = useState('type');
    const [value, setValue] = useState('');

    useEffect(() => {
        fetch('/animals.json')
            .then((response) => response.text())
            .then((text) => {
                const data = JSON.parse(text);
                setAnimals(data);
            })
            .catch((error) => console.log('ERROR:', error))
            .finally(() => console.log('Запит виконано'));
    }, []);

    const filtered = value.trim()
        ? animals.filter((animal) =>
              String(animal[field]).toLowerCase().includes(value.trim().toLowerCase())
          )
        : animals;

    return (
        <div className="app">
            <Header
                title="Список тварин"
            />

            <AnimalFilter
                field={field}
                value={value}
                onFieldChange={setField}
                onValueChange={setValue}
                onReset={() => setValue('')}
            />

            <AnimalList animals={filtered} />
        </div>
    );
}

export default App;
