function AnimalFilter({ field, value, onFieldChange, onValueChange, onReset }) {
    return (
        <div className="animal-filter">
            <label htmlFor="filter-field">Поле:</label>
            <select
                id="filter-field"
                value={field}
                onChange={(e) => onFieldChange(e.target.value)}
            >
                <option value="type">Тип</option>
                <option value="name">Назва</option>
            </select>

            <label htmlFor="filter-value">Значення:</label>
            <input
                id="filter-value"
                type="text"
                placeholder="Наприклад: Кіт"
                value={value}
                onChange={(e) => onValueChange(e.target.value)}
            />

            <button className="secondary" onClick={onReset}>
                Скинути
            </button>
        </div>
    );
}

export default AnimalFilter;
