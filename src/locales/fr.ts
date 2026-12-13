import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.reload': 'Recharger le fichier de configuration',
  'command.open': 'Ouvrir le fichier de configuration',

  'status.notLoaded': 'Pas encore chargé.',
  'status.noFile': 'Aucun fichier à « {path} ».',
  'status.noPath': 'Aucun fichier défini.',
  'status.waiting': 'En attente du démarrage du mode vim.',
  'status.loaded.one': '{count} ligne chargée depuis « {path} ».',
  'status.loaded.other': '{count} lignes chargées depuis « {path} ».',
  'status.loadedErrors': '{count} lignes chargées depuis « {path} » ; {errors} inutilisables. {details}',
  'error.line': 'ligne {line}',
  'error.more': '... et {count} de plus',

  'notice.status': 'Configuration vim : {status}',
  'notice.waitingVim': 'Configuration vim : le mode vim n’est pas encore actif. Activez-le dans les réglages de l’éditeur, puis rechargez.',
  'notice.problems.one': 'Configuration vim : {count} problème dans {path}\n{details}',
  'notice.problems.other': 'Configuration vim : {count} problèmes dans {path}\n{details}',
  'notice.obcommandNoId': 'Configuration vim : obcommand a besoin d’un identifiant de commande, par exemple :obcommand editor:toggle-bold',
  'notice.noCommand': 'Configuration vim : aucune commande « {id} »',
  'notice.created': 'Configuration vim : « {path} » créé avec quelques exemples.',
  'notice.hidden': 'Configuration vim : « {path} » est un fichier caché, Obsidian ne peut donc pas l’ouvrir. Modifiez-le dans un autre éditeur, ou nommez-le vimrc.md pour le modifier ici.',

  'settings.path.name': 'Fichier de configuration',
  'settings.path.desc': 'Chemin du fichier dans votre coffre, lu au démarrage du mode vim et à chaque modification du fichier. Un nom se terminant par .md peut être modifié ici ; la valeur par défaut fonctionne aussi avec un fichier de Vimrc Support.',
  'settings.actions.name': 'Actions sur le fichier de configuration',
  'settings.actions.desc': 'Recharge le fichier, ou le crée avec quelques exemples s’il n’existe pas encore.',
  'settings.status.name': 'Dernier chargement',
  'settings.button.reload': 'Recharger',
  'settings.button.createOpen': 'Créer ou ouvrir',
};

export default fr;
