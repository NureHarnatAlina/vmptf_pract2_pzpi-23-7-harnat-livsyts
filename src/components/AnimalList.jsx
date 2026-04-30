function AnimalList({ animals }) {
    if (animals.length === 0) {
        return (
            <section className="animal-list">
                <p className="empty-state">Нічого не знайдено</p>
            </section>
        );
    }

    return (
        <section className="animal-list">
            <h2>Усі тварини ({animals.length})</h2>

            <ul className="animal-grid">
                {animals.map((animal, index) => (
                    <li key={index} className="animal-item">
                        <img src={animal.photo} alt={animal.name} />
                        <h3>{animal.name}</h3>
                        <p>{animal.type}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default AnimalList;
