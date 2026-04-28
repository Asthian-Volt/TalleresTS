import { series } from './data';

const cuerpoTabla = document.getElementById('cuerpo-tabla') as HTMLTableSectionElement;

series.forEach((serie) => {
  const fila = document.createElement('tr');
  fila.innerHTML = `
    <td>${serie.id}</td>
    <td>${serie.name}</td>
    <td>${serie.channel}</td>
    <td>${serie.seasons}</td>
  `;
  cuerpoTabla.appendChild(fila);
});

const promedio = series.reduce((acc, serie) => acc + serie.seasons, 0) / series.length;

const filaPromedio = document.createElement('tr');
filaPromedio.innerHTML = `
  <td colspan="4">Seasons average: ${promedio}</td>
`;
cuerpoTabla.appendChild(filaPromedio);