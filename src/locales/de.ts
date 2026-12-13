import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.reload': 'Konfigurationsdatei neu laden',
  'command.open': 'Konfigurationsdatei öffnen',

  'status.notLoaded': 'Noch nicht geladen.',
  'status.noFile': 'Keine Datei unter „{path}“.',
  'status.noPath': 'Keine Datei festgelegt.',
  'status.waiting': 'Warte auf den Start des Vim-Modus.',
  'status.loaded.one': '{count} Zeile aus „{path}“ geladen.',
  'status.loaded.other': '{count} Zeilen aus „{path}“ geladen.',
  'status.loadedErrors': '{count} Zeilen aus „{path}“ geladen; {errors} konnten nicht verwendet werden. {details}',
  'error.line': 'Zeile {line}',
  'error.more': '... und {count} weitere',

  'notice.status': 'Vim-Konfiguration: {status}',
  'notice.waitingVim': 'Vim-Konfiguration: Der Vim-Modus läuft noch nicht. Schalte ihn in den Editor-Einstellungen ein und lade dann neu.',
  'notice.problems.one': 'Vim-Konfiguration: {count} Problem in {path}\n{details}',
  'notice.problems.other': 'Vim-Konfiguration: {count} Probleme in {path}\n{details}',
  'notice.obcommandNoId': 'Vim-Konfiguration: obcommand braucht eine Befehls-ID, zum Beispiel :obcommand editor:toggle-bold',
  'notice.noCommand': 'Vim-Konfiguration: Es gibt keinen Befehl „{id}“',
  'notice.created': 'Vim-Konfiguration: „{path}“ mit ein paar Beispielen angelegt.',
  'notice.hidden': 'Vim-Konfiguration: „{path}“ ist eine versteckte Datei, die Obsidian nicht öffnen kann. Bearbeite sie in einem anderen Editor oder nenne sie vimrc.md, um sie hier zu bearbeiten.',

  'settings.path.name': 'Konfigurationsdatei',
  'settings.path.desc': 'Pfad der Datei in deinem Tresor; sie wird beim Start des Vim-Modus und bei jeder Änderung gelesen. Ein Name mit der Endung .md lässt sich hier bearbeiten; der Standardwert funktioniert auch mit einer Datei von Vimrc Support.',
  'settings.actions.name': 'Aktionen für die Konfigurationsdatei',
  'settings.actions.desc': 'Lädt die Datei neu oder legt sie mit ein paar Beispielen an, falls es sie noch nicht gibt.',
  'settings.status.name': 'Letztes Laden',
  'settings.button.reload': 'Neu laden',
  'settings.button.createOpen': 'Anlegen oder öffnen',
};

export default de;
