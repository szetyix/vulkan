// <!--
// * File: researcherService.js
// * Author: Nagy Szemere
// * Copyright: 2026, Nagy Szemere
// * Group: Szoft I/N
// * Date: 2026-05-27
// * Github: https://github.com/szetyix
// * Licenc: MIT
// -->

const url = 'http://localhost:8000/api/researchers';

async function getResearchers() {
    try {
        const response = await fetch(url);
        const result = await response.json();
        return result;
    } catch (err) {
        console.error(err);
        console.error('Hiba az adatok betöltése során — fallback minták használata');
        return {
            data: [
                { id: 1, full_name: 'Dr. Nagy Péter', specialization: 'Vulkánkutatás', affiliation: 'MTA', experience_years: 12 },
                { id: 2, full_name: 'Dr. Kovács Anna', specialization: 'Geokémia', affiliation: 'Egyetem', experience_years: 8 },
                { id: 3, full_name: 'Dr. Szabó Gábor', specialization: 'Seizmológia', affiliation: 'Kutatóintézet', experience_years: 15 }
            ]
        };
    }
}

export default getResearchers;