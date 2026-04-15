import { useState } from "react";
import ShowMeteo from "./ShowMeteo";

export default function Recherche() {

    const [city, setCity] = useState('Agadir');
    const [cityInput, setCityInput] = useState('Agadir');
    const [search, setSearch] = useState(false);
    const key = import.meta.env.VITE_API_KEY;
    

    let now = new Date();

    function format_day(day = new Date()) {
        return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
    }

    function handlClick() {
        setSearch(prev => !prev);
        setCity(cityInput);
    }

    function handleChange(e) {
        setCityInput(e.target.value);
    }

    return (
        <section>
            <input type="text" placeholder="set the name of the city"  value={cityInput} onChange={handleChange} />
            <button onClick={handlClick}>okay</button>

            <h1>meteo info for {city}</h1>

            {
                Array.from({ length: 7 }).map((_, i) => {
                    const nextDate = new Date(now);
                    nextDate.setDate(now.getDate() + i);

                    return (
                        <>
                            <ShowMeteo key={i} search={search} apikey={key} city={city} date={format_day(nextDate)} />
                            <br />
                            <hr />
                        </>
                    );
                })}

        </section>
    );
}