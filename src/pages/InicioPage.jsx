import { APP_CREADO_POR } from '../api/config';

function InicioPage() {
  return (
    <div>
      <h1>Sistema de gestion</h1>
      <p>Bienvenido a la aplicacion React conectada con la API en Express.</p>
      <p>{APP_CREADO_POR}.</p>
      <p>Usa el menu para navegar entre los modulos de Usuarios, Productos, Clientes y Proveedores.</p>
      <p>En cada modulo puedes listar, crear, editar y eliminar registros.</p>
    </div>
  );
}

export default InicioPage;
