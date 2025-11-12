const API_URL = "https://api.jikan.moe/v4/top/anime?type=ona"; 

const SELECT_ELEMENT = document.getElementById('select-anime-title');
const TABLE_BODY = document.getElementById('table-body');
const LOADING_MESSAGE = document.getElementById('loading-message');

let animeData = []; 

function crearElemento(tag, className = '', content = '', attributes = {}) {
    const elemento = document.createElement(tag);
    if (className) elemento.className = className;
    if (content) elemento.textContent = content;
    for (const key in attributes) {
        elemento.setAttribute(key, attributes[key]);
    }
    return elemento;
}

async function fetchData() {
    try {
        LOADING_MESSAGE.textContent = "Cargando datos de la API...";
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`Error al cargar la API: ${response.status}`);
        }
        const data = await response.json();
        animeData = data.data; 

        LOADING_MESSAGE.textContent = ""; 

        
        populateCombobox(animeData);
        renderTable(animeData);
        
    } catch (error) {
        console.error("Error en la carga inicial:", error);
        LOADING_MESSAGE.textContent = ` Error al cargar los datos: ${error.message}`;
    }
}


function populateCombobox(data) {
    SELECT_ELEMENT.innerHTML = '<option value="all"> Mostrar Todos </option>';

    data.forEach(item => {
        const title = item.title || item.title_english || "Sin título";
        const option = crearElemento('option', '', title, { value: title });
        SELECT_ELEMENT.appendChild(option);
    });
}


function renderTable(dataToDisplay) {
    TABLE_BODY.innerHTML = ''; 
    
    if (dataToDisplay.length === 0) {
        TABLE_BODY.innerHTML = `<tr><td colspan="5">No hay resultados para mostrar.</td></tr>`;
        return;
    }

    dataToDisplay.forEach(item => {
        const row = document.createElement('tr');
        
        const titleEnglish = item.title_english || 'N/A';
        row.appendChild(crearElemento('td', '', titleEnglish));
        
        const titleJapanese = item.title_japanese || 'N/A';
        row.appendChild(crearElemento('td', '', titleJapanese));
        
        const imgCell = document.createElement('td');
        const imgUrl = item.images?.jpg?.image_url || 'placeholder.png'; 
        const img = crearElemento('img', 'anime-image', '', { src: imgUrl, alt: titleEnglish });
        imgCell.appendChild(img);
        row.appendChild(imgCell);

        const episodes = item.episodes || 'N/A';
        row.appendChild(crearElemento('td', '', episodes.toString()));
        
        const duration = item.duration || 'N/A';
        row.appendChild(crearElemento('td', '', duration));

        TABLE_BODY.appendChild(row);
    });
}

function handleSelectChange(event) {
    const selectedTitle = event.target.value;
    
    if (selectedTitle === 'all') {
        renderTable(animeData);
    } else {
        const filteredData = animeData.filter(item => 
            (item.title || item.title_english) === selectedTitle
        );
        renderTable(filteredData);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    fetchData();
    SELECT_ELEMENT.addEventListener('change', handleSelectChange);
});