import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.reload': '설정 파일 다시 불러오기',
  'command.open': '설정 파일 열기',

  'status.notLoaded': '아직 불러오지 않았습니다.',
  'status.noFile': '"{path}"에 파일이 없습니다.',
  'status.noPath': '파일이 지정되지 않았습니다.',
  'status.waiting': 'Vim 모드가 시작되기를 기다리는 중입니다.',
  'status.loaded.one': '"{path}"에서 {count}줄을 불러왔습니다.',
  'status.loaded.other': '"{path}"에서 {count}줄을 불러왔습니다.',
  'status.loadedErrors': '"{path}"에서 {count}줄을 불러왔고, {errors}줄은 사용할 수 없었습니다. {details}',
  'error.line': '{line}번째 줄',
  'error.more': '... 외 {count}개',

  'notice.status': 'Vim 설정: {status}',
  'notice.waitingVim': 'Vim 설정: Vim 모드가 아직 실행 중이 아닙니다. 편집기 설정에서 켠 다음 다시 불러오세요.',
  'notice.problems.one': 'Vim 설정: {path}에 문제 {count}개\n{details}',
  'notice.problems.other': 'Vim 설정: {path}에 문제 {count}개\n{details}',
  'notice.obcommandNoId': 'Vim 설정: obcommand에는 명령 ID가 필요합니다. 예: :obcommand editor:toggle-bold',
  'notice.noCommand': 'Vim 설정: "{id}" 명령이 없습니다',
  'notice.created': 'Vim 설정: 예제 몇 개가 들어 있는 "{path}"을(를) 만들었습니다.',
  'notice.hidden': 'Vim 설정: "{path}"은(는) 숨김 파일이라 Obsidian에서 열 수 없습니다. 다른 편집기로 수정하거나 vimrc.md로 이름을 지어 여기서 수정하세요.',

  'settings.path.name': '설정 파일',
  'settings.path.desc': '보관함 안 파일의 경로로, Vim 모드가 시작될 때와 파일이 바뀔 때마다 읽습니다. .md로 끝나는 이름은 여기서 편집할 수 있으며, 기본값은 Vimrc Support 파일에서도 작동합니다.',
  'settings.actions.name': '설정 파일 작업',
  'settings.actions.desc': '파일을 다시 불러오거나, 아직 없으면 예제 몇 개와 함께 만듭니다.',
  'settings.status.name': '마지막 불러오기',
  'settings.button.reload': '다시 불러오기',
  'settings.button.createOpen': '만들기 또는 열기',
};

export default ko;
