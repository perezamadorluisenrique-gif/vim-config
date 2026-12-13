import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.reload': 'Recargar el archivo de configuración',
  'command.open': 'Abrir el archivo de configuración',

  'status.notLoaded': 'Aún no se ha cargado.',
  'status.noFile': 'No hay ningún archivo en «{path}».',
  'status.noPath': 'No se ha indicado ningún archivo.',
  'status.waiting': 'Esperando a que arranque el modo vim.',
  'status.loaded.one': 'Se cargó {count} línea de «{path}».',
  'status.loaded.other': 'Se cargaron {count} líneas de «{path}».',
  'status.loadedErrors': 'Se cargaron {count} líneas de «{path}»; {errors} no se pudieron usar. {details}',
  'error.line': 'línea {line}',
  'error.more': '... y {count} más',

  'notice.status': 'Configuración de vim: {status}',
  'notice.waitingVim': 'Configuración de vim: el modo vim aún no está activo. Actívalo en los ajustes del editor y vuelve a cargar.',
  'notice.problems.one': 'Configuración de vim: {count} problema en {path}\n{details}',
  'notice.problems.other': 'Configuración de vim: {count} problemas en {path}\n{details}',
  'notice.obcommandNoId': 'Configuración de vim: obcommand necesita el ID de un comando, por ejemplo :obcommand editor:toggle-bold',
  'notice.noCommand': 'Configuración de vim: no existe el comando «{id}»',
  'notice.created': 'Configuración de vim: se creó «{path}» con algunos ejemplos.',
  'notice.hidden': 'Configuración de vim: «{path}» es un archivo oculto, así que Obsidian no puede abrirlo. Edítalo con otro editor o llámalo vimrc.md para editarlo aquí.',

  'settings.path.name': 'Archivo de configuración',
  'settings.path.desc': 'Ruta del archivo en tu bóveda; se lee al iniciarse el modo vim y cada vez que el archivo cambia. Un nombre que acabe en .md se puede editar aquí; el valor predeterminado también funciona con un archivo de Vimrc Support.',
  'settings.actions.name': 'Acciones del archivo de configuración',
  'settings.actions.desc': 'Recarga el archivo, o lo crea con algunos ejemplos si todavía no existe.',
  'settings.status.name': 'Última carga',
  'settings.button.reload': 'Recargar',
  'settings.button.createOpen': 'Crear o abrir',
};

export default es;
