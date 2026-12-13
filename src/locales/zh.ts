import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.reload': '重新加载配置文件',
  'command.open': '打开配置文件',

  'status.notLoaded': '尚未加载。',
  'status.noFile': '"{path}" 处没有文件。',
  'status.noPath': '未设置文件。',
  'status.waiting': '正在等待 Vim 模式启动。',
  'status.loaded.one': '已从 "{path}" 加载 {count} 行。',
  'status.loaded.other': '已从 "{path}" 加载 {count} 行。',
  'status.loadedErrors': '已从 "{path}" 加载 {count} 行；有 {errors} 行无法使用。{details}',
  'error.line': '第 {line} 行',
  'error.more': '……还有 {count} 个',

  'notice.status': 'Vim 配置：{status}',
  'notice.waitingVim': 'Vim 配置：Vim 模式尚未运行。请先在编辑器设置中开启，然后重新加载。',
  'notice.problems.one': 'Vim 配置：{path} 中有 {count} 个问题\n{details}',
  'notice.problems.other': 'Vim 配置：{path} 中有 {count} 个问题\n{details}',
  'notice.obcommandNoId': 'Vim 配置：obcommand 需要一个命令 ID，例如 :obcommand editor:toggle-bold',
  'notice.noCommand': 'Vim 配置：没有命令 "{id}"',
  'notice.created': 'Vim 配置：已创建 "{path}"，其中有几个示例。',
  'notice.hidden': 'Vim 配置："{path}" 是隐藏文件，Obsidian 无法打开。请用其他编辑器编辑，或改名为 vimrc.md 以便在这里编辑。',

  'settings.path.name': '配置文件',
  'settings.path.desc': '仓库中该文件的路径，在 Vim 模式启动时以及文件变化时读取。以 .md 结尾的文件可以在这里编辑；默认值也适用于 Vimrc Support 的文件。',
  'settings.actions.name': '配置文件操作',
  'settings.actions.desc': '重新加载文件；如果文件还不存在，则创建一个带示例的文件。',
  'settings.status.name': '上次加载',
  'settings.button.reload': '重新加载',
  'settings.button.createOpen': '创建或打开',
};

export default zh;
