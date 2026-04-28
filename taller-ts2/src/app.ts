import { series } from './data';

const cuerpoTabla = document.getElementById('cuerpo-tabla') as HTMLTableSectionElement;

series.forEach((serie) => {
  const fila = document.createElement('tr');
  fila.style.cursor = 'pointer';
  fila.innerHTML = `
    <td>${serie.id}</td>
    <td>${serie.name}</td>
    <td>${serie.channel}</td>
    <td>${serie.seasons}</td>
  `;

  fila.addEventListener('click', () => {
    (document.getElementById('detalle-img') as HTMLImageElement).src = serie.imageUrl;
    document.getElementById('detalle-nombre')!.textContent = serie.name;
    document.getElementById('detalle-descripcion')!.textContent = serie.description;
    (document.getElementById('detalle-url') as HTMLAnchorElement).href = serie.url;
    document.getElementById('detalle')!.style.display = 'block';
  });

  cuerpoTabla.appendChild(fila);
});

const promedio = series.reduce((acc, serie) => acc + serie.seasons, 0) / series.length;

const filaPromedio = document.createElement('tr');
filaPromedio.innerHTML = `
  <td colspan="4">Seasons average: ${promedio}</td>
`;
cuerpoTabla.appendChild(filaPromedio);