import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.reload': '設定ファイルを再読み込み',
  'command.open': '設定ファイルを開く',

  'status.notLoaded': 'まだ読み込まれていません。',
  'status.noFile': '"{path}" にファイルがありません。',
  'status.noPath': 'ファイルが設定されていません。',
  'status.waiting': 'Vim モードの起動を待っています。',
  'status.loaded.one': '"{path}" から {count} 行を読み込みました。',
  'status.loaded.other': '"{path}" から {count} 行を読み込みました。',
  'status.loadedErrors': '"{path}" から {count} 行を読み込みました。使えなかった行: {errors}。{details}',
  'error.line': '{line} 行目',
  'error.more': '……ほか {count} 件',

  'notice.status': 'Vim 設定: {status}',
  'notice.waitingVim': 'Vim 設定: Vim モードがまだ動いていません。エディターの設定でオンにしてから再読み込みしてください。',
  'notice.problems.one': 'Vim 設定: {path} に {count} 件の問題があります\n{details}',
  'notice.problems.other': 'Vim 設定: {path} に {count} 件の問題があります\n{details}',
  'notice.obcommandNoId': 'Vim 設定: obcommand にはコマンド ID が必要です。例: :obcommand editor:toggle-bold',
  'notice.noCommand': 'Vim 設定: コマンド "{id}" がありません',
  'notice.created': 'Vim 設定: いくつかの例を入れた "{path}" を作成しました。',
  'notice.hidden': 'Vim 設定: "{path}" は隠しファイルのため、Obsidian では開けません。別のエディターで編集するか、vimrc.md という名前にしてここで編集してください。',

  'settings.path.name': '設定ファイル',
  'settings.path.desc': '保管庫内のファイルのパス。Vim モードの起動時とファイルの変更時に読み込まれます。.md で終わる名前ならここで編集できます。既定値は Vimrc Support のファイルでも使えます。',
  'settings.actions.name': '設定ファイルの操作',
  'settings.actions.desc': 'ファイルを再読み込みします。まだなければ、いくつかの例を入れて作成します。',
  'settings.status.name': '前回の読み込み',
  'settings.button.reload': '再読み込み',
  'settings.button.createOpen': '作成または開く',
};

export default ja;
