// <!--
// * File: researcher.js
// * Author: Nagy Szemere
// * Copyright: 2026, Nagy Szemere
// * Group: Szoft I/N
// * Date: 2026-05-27
// * Github: https://github.com/szetyix
// * Licenc: MIT
// -->

import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'
import getResearchers from './researcherService.js'

const doc = {
    tbody: document.querySelector('#tbody')
}

async function init() {
    if (!doc.tbody) return console.error('No tbody element found for researchers table');
    try {
        const result = await getResearchers();
        const list = Array.isArray(result) ? result : (result && result.data) ? result.data : [];

        if (!list || list.length === 0) {
            doc.tbody.innerHTML = '<tr><td colspan="5">Nincs megjeleníthető adat</td></tr>';
            return;
        }

        const rows = list.map(researcher => `
            <tr>
                <td>${researcher.id ?? ''}</td>
                <td>${researcher.full_name ?? researcher.name ?? ''}</td>
                <td>${researcher.specialization ?? ''}</td>
                <td>${researcher.affiliation ?? ''}</td>
                <td>${researcher.experience_years ?? researcher.years ?? ''}</td>
            </tr>
        `).join('');

        doc.tbody.innerHTML = rows;
    } catch (err) {
        console.error('Error rendering researchers', err);
        doc.tbody.innerHTML = '<tr><td colspan="5">Hiba az adatok betöltésénél</td></tr>';
    }
}

init();