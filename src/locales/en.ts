// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.reload': 'Reload config file',
  'command.open': 'Open config file',

  // Status
  'status.notLoaded': 'Not loaded yet.',
  'status.noFile': 'No file at "{path}".',
  'status.noPath': 'No file set.',
  'status.waiting': 'Waiting for vim mode to start.',
  'status.loaded.one': 'Loaded {count} line from "{path}".',
  'status.loaded.other': 'Loaded {count} lines from "{path}".',
  'status.loadedErrors': 'Loaded {count} lines from "{path}"; {errors} could not be used. {details}',
  'error.line': 'line {line}',
  'error.more': '... and {count} more',

  // Notices
  'notice.status': 'Vim config: {status}',
  'notice.waitingVim': 'Vim config: vim mode is not running yet. Turn it on in the editor settings, then reload.',
  'notice.problems.one': 'Vim config: {count} problem in {path}\n{details}',
  'notice.problems.other': 'Vim config: {count} problems in {path}\n{details}',
  'notice.obcommandNoId': 'Vim config: obcommand needs a command ID, for example :obcommand editor:toggle-bold',
  'notice.noCommand': 'Vim config: no command "{id}"',
  'notice.created': 'Vim config: created "{path}" with a few examples.',
  'notice.hidden': 'Vim config: "{path}" is a hidden file, so Obsidian cannot open it. Edit it in another editor, or name it vimrc.md to edit it here.',

  // Settings
  'settings.path.name': 'Config file',
  'settings.path.desc': 'Path of the file in your vault, read when vim mode starts and whenever the file changes. A name ending in .md can be edited here; the default also works with a Vimrc Support file.',
  'settings.actions.name': 'Config file actions',
  'settings.actions.desc': 'Reload the file, or create it with a few examples if it does not exist yet.',
  'settings.status.name': 'Last load',
  'settings.button.reload': 'Reload',
  'settings.button.createOpen': 'Create or open',
} as const;

export default en;
