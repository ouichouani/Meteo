// Affichage des Conditions Météorologiques Actuelles : L'application doit afficher les conditions météorologiques actuelles pour une citye spécifiée, y compris la température, l'humidité, la vitesse du vent, et la description générale de la météo.
// Recherche par citye : Les utilisateurs doivent pouvoir saisir le nom d'une citye dans un champ de recherche et obtenir les prévisions météorologiques correspondantes.
// Affichage des Prévisions à Court Terme : En plus des conditions actuelles, l'application doit afficher les prévisions météorologiques à court terme pour les prochaines heures (par exemple, les trois prochaines heures).
// Design Convivial : L'interface utilisateur doit être conviviale et attrayante, avec une mise en page claire et des éléments visuels pertinents pour représenter les conditions météorologiques.

import { useEffect, useState } from "react";


export default function ShowMeteo({ city, date, apikey , search }) {

    const [data, setData] = useState();

    useEffect(() => {

        async function fetchData() {
            const response = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=${apikey}&q=${city}&dt=${date}&aqi=no`);
            const jsonResponse = await response.json();
            console.log(jsonResponse);
            setData(jsonResponse);
        }

        fetchData();
    }, [search]);


    return (

        <section>
            <img src={data?.current.condition.icon} alt="" />
            <h2> - temperatur for {city} in {data?.forecast.forecastday[0].date}</h2>
            <p>- avgtemp_c : {data?.forecast.forecastday[0].day.avgtemp_c} </p>
            <p>- maxtemp_c : {data?.forecast.forecastday[0].day.maxtemp_c} </p>
            <p>- mintemp_c : {data?.forecast.forecastday[0].day.mintemp_c} </p>

            <p>- moon_phase : {data?.forecast.forecastday[0].astro.moon_phase} </p>
            <p>- moonrise : {data?.forecast.forecastday[0].astro.moonrise} </p>
            <p>- moonset : {data?.forecast.forecastday[0].astro.moonset} </p>
            <p>- sunrise : {data?.forecast.forecastday[0].astro.sunrise} </p>
            <p>- sunset : {data?.forecast.forecastday[0].astro.sunset} </p>


            <p>- temp_c : {data?.current.temp_c} </p>

            <h2> - wind and chance of rain for {city}</h2>

            <p>- daily_chance_of_rain : {data?.forecast.forecastday[0].day.daily_chance_of_rain} </p>
            <p>- daily_chance_of_snow : {data?.forecast.forecastday[0].day.daily_chance_of_snow} </p>
            <p>- daily_will_it_rain : {data?.forecast.forecastday[0].day.daily_will_it_rain} </p>
            <p>- daily_will_it_snow : {data?.forecast.forecastday[0].day.daily_will_it_snow} </p>
            <p>- maxtemp_c : {data?.forecast.forecastday[0].day.maxtemp_c} </p>
            <p>- maxtemp_f : {data?.forecast.forecastday[0].day.maxtemp_f} </p>
            <p>- maxwind_kph : {data?.forecast.forecastday[0].day.maxwind_kph} </p>
            <p>- maxwind_mph : {data?.forecast.forecastday[0].day.maxwind_mph} </p>
        </section>
    )
}