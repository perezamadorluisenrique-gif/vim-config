import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.reload': 'Recarregar o arquivo de configuração',
  'command.open': 'Abrir o arquivo de configuração',

  'status.notLoaded': 'Ainda não carregado.',
  'status.noFile': 'Não há arquivo em "{path}".',
  'status.noPath': 'Nenhum arquivo definido.',
  'status.waiting': 'Aguardando o modo vim iniciar.',
  'status.loaded.one': '{count} linha carregada de "{path}".',
  'status.loaded.other': '{count} linhas carregadas de "{path}".',
  'status.loadedErrors': '{count} linhas carregadas de "{path}"; {errors} não puderam ser usadas. {details}',
  'error.line': 'linha {line}',
  'error.more': '... e mais {count}',

  'notice.status': 'Configuração do vim: {status}',
  'notice.waitingVim': 'Configuração do vim: o modo vim ainda não está ativo. Ative-o nas configurações do editor e recarregue.',
  'notice.problems.one': 'Configuração do vim: {count} problema em {path}\n{details}',
  'notice.problems.other': 'Configuração do vim: {count} problemas em {path}\n{details}',
  'notice.obcommandNoId': 'Configuração do vim: obcommand precisa de um ID de comando, por exemplo :obcommand editor:toggle-bold',
  'notice.noCommand': 'Configuração do vim: não há o comando "{id}"',
  'notice.created': 'Configuração do vim: "{path}" criado com alguns exemplos.',
  'notice.hidden': 'Configuração do vim: "{path}" é um arquivo oculto, então o Obsidian não consegue abri-lo. Edite-o em outro editor ou nomeie-o vimrc.md para editá-lo aqui.',

  'settings.path.name': 'Arquivo de configuração',
  'settings.path.desc': 'Caminho do arquivo no seu cofre, lido quando o modo vim inicia e sempre que o arquivo muda. Um nome terminado em .md pode ser editado aqui; o padrão também funciona com um arquivo do Vimrc Support.',
  'settings.actions.name': 'Ações do arquivo de configuração',
  'settings.actions.desc': 'Recarrega o arquivo ou o cria com alguns exemplos se ainda não existir.',
  'settings.status.name': 'Último carregamento',
  'settings.button.reload': 'Recarregar',
  'settings.button.createOpen': 'Criar ou abrir',
};

export default ptBR;
