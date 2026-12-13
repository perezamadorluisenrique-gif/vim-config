import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'command.reload': 'Перезагрузить файл конфигурации',
  'command.open': 'Открыть файл конфигурации',

  'status.notLoaded': 'Ещё не загружено.',
  'status.noFile': 'Файла «{path}» нет.',
  'status.noPath': 'Файл не указан.',
  'status.waiting': 'Ожидание запуска режима vim.',
  'status.loaded.one': 'Загружена {count} строка из «{path}».',
  'status.loaded.other': 'Загружено строк из «{path}»: {count}.',
  'status.loadedErrors': 'Загружено строк из «{path}»: {count}; не удалось использовать: {errors}. {details}',
  'error.line': 'строка {line}',
  'error.more': '... и ещё {count}',

  'notice.status': 'Конфигурация vim: {status}',
  'notice.waitingVim': 'Конфигурация vim: режим vim ещё не запущен. Включите его в настройках редактора и перезагрузите.',
  'notice.problems.one': 'Конфигурация vim: проблем в {path}: {count}\n{details}',
  'notice.problems.other': 'Конфигурация vim: проблем в {path}: {count}\n{details}',
  'notice.obcommandNoId': 'Конфигурация vim: obcommand нужен идентификатор команды, например :obcommand editor:toggle-bold',
  'notice.noCommand': 'Конфигурация vim: команды «{id}» нет',
  'notice.created': 'Конфигурация vim: создан «{path}» с несколькими примерами.',
  'notice.hidden': 'Конфигурация vim: «{path}» — скрытый файл, Obsidian не может его открыть. Измените его в другом редакторе или назовите vimrc.md, чтобы править здесь.',

  'settings.path.name': 'Файл конфигурации',
  'settings.path.desc': 'Путь к файлу в хранилище; читается при запуске режима vim и при каждом изменении файла. Файл с именем на .md можно править здесь; значение по умолчанию подходит и для файла Vimrc Support.',
  'settings.actions.name': 'Действия с файлом конфигурации',
  'settings.actions.desc': 'Перезагружает файл или создаёт его с несколькими примерами, если его ещё нет.',
  'settings.status.name': 'Последняя загрузка',
  'settings.button.reload': 'Перезагрузить',
  'settings.button.createOpen': 'Создать или открыть',
};

export default ru;
