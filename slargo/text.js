// All words on the site, in the three languages.
const TEXT = {
  fr: {
    title: 'Slargo', map: 'Carte', intro: 'Des endroits de Marseille où l’on peut entrer, rester et se retrouver sans payer.',
    search: 'Chercher un lieu', filter: 'Type de lieu', filterSport: 'Type de sport', all: 'Tous', green: 'Parcs', square: 'Places', sea: 'Mer', indoor: 'À l’intérieur', sport: 'Sport',
    empty: 'Aucun lieu ne correspond.', suggest: 'Proposer un lieu', back: 'Retour à la liste',
    about: 'Première version. Un point plein est un lieu public, un cercle vide est un lieu géré par une structure privée et ouvert à tous. Les horaires peuvent changer : vérifiez avant de vous déplacer.',
    suggestIntro: 'Un lieu public, ou privé mais libre d’accès, où l’on peut rester sans rien acheter.',
    fName: 'Nom du lieu', fWhere: 'Adresse ou repère', fWhy: 'Pourquoi s’y retrouver ? Horaires, accès…',
    send: 'Envoyer par e-mail', mailHint: 'Votre messagerie va s’ouvrir. Sinon, écrivez à', copy: 'Copier la proposition', copied: 'Copié.', copyFail: 'La copie n’a pas marché. Voici le texte :', notSet: 'L’envoi n’est pas encore activé sur cette version. Votre texte est copié, rien n’est envoyé.',
    invite: 'Inviter quelqu’un ici', inviteText: 'On se retrouve ici ? {name}, Marseille', copyAddress: 'Copier l’adresse',
    address: 'Adresse', hours: 'Horaires', access: 'Accès', source: 'Source des informations', noHours: 'Horaires à vérifier', isPrivate: 'Lieu géré par une structure privée, ouvert à tous.',
    days: ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'], arr: n => n === 1 ? '1er' : n + 'e',
    loadFail: 'La carte n’a pas pu se charger. Rechargez la page.', zoomIn: 'Zoomer', zoomOut: 'Dézoomer',
    locate: 'Voir ma position', locateRefused: 'Position refusée. Vous pouvez l’autoriser dans les réglages du navigateur.', locateFail: 'Position introuvable. Réessayez.', locateOutside: 'Vous êtes en dehors de la carte, qui couvre seulement Marseille.', locateNone: 'Ce navigateur ne permet pas de vous localiser.',
    hoursOf: {
      seasonal: 'Horaires généraux des parcs municipaux : 7:00–19:00 de septembre à mai, 7:00–21:00 de juin à août', late: '6:30–21:00 toute l’année', pharo: '7:00–21:00 toute l’année', always: 'Ouvert jour et nuit',
      varies: 'Variables selon la date, voir la source', mucem: 'Tous les jours sauf mardi, dès 10:00. Fermeture à 18:00 en hiver, plus tard en été'
    },
    sportNames: { fitness: 'Street workout, musculation', petanque: 'Pétanque et boules', pingpong: 'Ping-pong', basket: 'Basket', multi: 'Terrain multisports', skate: 'Skate' },
    notes: {
      sisters: 'Gratuit. Jardin partagé, aire de jeux et tables de pique-nique.', playpicnic: 'Gratuit. Aire de jeux et de pique-nique.', saintmarcel: 'Gratuit. Aire de jeux, terrain de sport et boulodrome.', royfarm: 'Accueil gratuit aux heures du marché de la ferme. Aussi le lundi 17:00–18:30 en juillet et août ; le mercredi jusqu’à 18:00 de novembre à février.', colletfarm: 'Ouverte gratuitement au public à ces horaires. À vérifier avant de venir.', cascade: 'Gratuit, sans réservation.', mac: 'Collections permanentes gratuites, expositions temporaires payantes. Fermé le lundi.', castellane: 'Entrée gratuite, dans la station de métro. Fermée le week-end.', medusa: 'Gratuit. Expositions, lectures, musique, danse et débats.',
      cityfree: 'Équipement en libre accès, selon la Ville de Marseille.', cityPart: 'Une partie des équipements est en libre accès selon la Ville de Marseille. Le reste vient d’autres sources publiques, non vérifié sur place.', tourism: 'Accès gratuit, selon l’office de tourisme.', bowl: 'Accès gratuit, selon la Ville de Marseille. Certains créneaux sont réservés au BMX, voir la source.', cityapprox: 'Équipement en libre accès, selon la Ville de Marseille. Position approximative sur la carte.',
      sportOsm: 'OpenStreetMap situe cet équipement dans un espace public. Accès et état non vérifiés sur place.', sportRegister: 'Déclaré en accès libre dans le registre national des équipements sportifs. Accès et état non vérifiés sur place.',
      library: 'Entrée libre, sans inscription. Fermé le lundi et les jours fériés.', archives: 'Expositions et services gratuits pour tous. Horaires à vérifier.', museum: 'Collections permanentes gratuites. Fermé le lundi.',
      mucem: 'Les espaces extérieurs du fort et la traversée du musée sont gratuits. Les expositions sont payantes.', church: 'Entrée gratuite. Lieu de culte.',
      friche: 'Site culturel avec aire de jeux et de sport. Certains spectacles sont payants. Conditions d’accès à vérifier.', levat: 'Devient un parc municipal le 1er janvier 2027. Conditions d’accès à vérifier.'
    }
  },
  en: {
    title: 'Slargo', map: 'Map', intro: 'Places in Marseille where you can walk in, stay and meet people without paying.',
    search: 'Search for a place', filter: 'Type of place', filterSport: 'Type of sport', all: 'All', green: 'Parks', square: 'Squares', sea: 'Sea', indoor: 'Indoors', sport: 'Sports',
    empty: 'No place matches.', suggest: 'Suggest a place', back: 'Back to the list',
    about: 'First version. A solid dot is a public place, an open circle is run by a private organisation and open to everyone. Hours can change, so check before you go.',
    suggestIntro: 'A public place, or a private one with free access, where people can stay without buying anything.',
    fName: 'Name of the place', fWhere: 'Address or landmark', fWhy: 'Why meet there? Hours, access…',
    send: 'Send by email', mailHint: 'Your mail app will open. If it does not, write to', copy: 'Copy the suggestion', copied: 'Copied.', copyFail: 'Copying did not work. Here is the text:', notSet: 'Sending is not switched on in this version. Your text is copied, nothing is sent.',
    invite: 'Invite someone here', inviteText: 'Shall we meet here? {name}, Marseille', copyAddress: 'Copy address',
    address: 'Address', hours: 'Hours', access: 'Access', source: 'Source of this information', noHours: 'Hours to be checked', isPrivate: 'Run by a private organisation, open to everyone.',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], arr: n => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'),
    loadFail: 'The map could not load. Reload the page.', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
    locate: 'Show my position', locateRefused: 'Location was refused. You can allow it in your browser settings.', locateFail: 'Your position could not be found. Try again.', locateOutside: 'You are outside the map, which only covers Marseille.', locateNone: 'This browser cannot locate you.',
    hoursOf: {
      seasonal: 'General hours of city parks: 7:00–19:00 from September to May, 7:00–21:00 from June to August', late: '6:30–21:00 all year', pharo: '7:00–21:00 all year', always: 'Open day and night',
      varies: 'They vary by date, see the source', mucem: 'Every day except Tuesday, from 10:00. Closes at 18:00 in winter, later in summer'
    },
    sportNames: { fitness: 'Street workout', petanque: 'Pétanque and boules', pingpong: 'Ping-pong', basket: 'Basketball', multi: 'Multi-sport court', skate: 'Skateboarding' },
    notes: {
      sisters: 'Free. Shared garden, playground and picnic tables.', playpicnic: 'Free. Playground and picnic area.', saintmarcel: 'Free. Playground, sports field and pétanque court.', royfarm: 'Free to visit during the farm market. Also Mondays 17:00–18:30 in July and August; Wednesdays until 18:00 from November to February.', colletfarm: 'Free and open to the public at these times. Check before you go.', cascade: 'Free, no booking needed.', mac: 'Permanent collections are free, temporary exhibitions need a ticket. Closed on Mondays.', castellane: 'Free entry, inside the metro station. Closed at weekends.', medusa: 'Free. Exhibitions, readings, music, dance and debates.',
      cityfree: 'Free-access equipment, according to the City of Marseille.', cityPart: 'Some of the equipment is free to use according to the City of Marseille. The rest comes from other public sources and was not checked on site.', tourism: 'Free access, according to the tourist office.', bowl: 'Free access, according to the City of Marseille. Some time slots are kept for BMX, see the source.', cityapprox: 'Free-access equipment, according to the City of Marseille. Its position on the map is approximate.',
      sportOsm: 'OpenStreetMap places this equipment in a public space. Access and condition not checked on site.', sportRegister: 'Listed as open access in the French national register of sports facilities. Access and condition not checked on site.',
      library: 'Free entry, no card needed. Closed on Mondays and public holidays.', archives: 'Exhibitions and services are free for everyone. Hours to be checked.', museum: 'Permanent collections are free. Closed on Mondays.',
      mucem: 'The outdoor areas of the fort and the walk through the museum are free. Exhibitions need a ticket.', church: 'Free entry. Place of worship.',
      friche: 'Cultural site with a play and sports area. Some shows need a ticket. Access conditions to be checked.', levat: 'Becomes a city park on 1 January 2027. Access conditions to be checked.'
    }
  },
  it: {
    title: 'Slargo', map: 'Mappa', intro: 'Luoghi di Marsiglia dove si può entrare, restare e incontrarsi senza pagare.',
    search: 'Cerca un luogo', filter: 'Tipo di luogo', filterSport: 'Tipo di sport', all: 'Tutti', green: 'Parchi', square: 'Piazze', sea: 'Mare', indoor: 'Al chiuso', sport: 'Sport',
    empty: 'Nessun luogo corrisponde.', suggest: 'Proponi un luogo', back: 'Torna alla lista',
    about: 'Prima versione. Un punto pieno è un luogo pubblico, un cerchio vuoto è un luogo gestito da un ente privato e aperto a tutti. Gli orari possono cambiare: controlla prima di andare.',
    suggestIntro: 'Un luogo pubblico, o privato ma ad accesso libero, dove si può restare senza comprare nulla.',
    fName: 'Nome del luogo', fWhere: 'Indirizzo o punto di riferimento', fWhy: 'Perché incontrarsi lì? Orari, accesso…',
    send: 'Invia per e-mail', mailHint: 'Si aprirà la tua posta. Altrimenti scrivi a', copy: 'Copia la proposta', copied: 'Copiato.', copyFail: 'La copia non è riuscita. Ecco il testo:', notSet: 'L’invio non è ancora attivo in questa versione. Il testo è copiato, non viene inviato nulla.',
    invite: 'Invita qualcuno qui', inviteText: 'Ci vediamo qui? {name}, Marsiglia', copyAddress: 'Copia indirizzo',
    address: 'Indirizzo', hours: 'Orari', access: 'Accesso', source: 'Fonte delle informazioni', noHours: 'Orari da verificare', isPrivate: 'Gestito da un ente privato, aperto a tutti.',
    days: ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'], arr: n => n + '°',
    loadFail: 'La mappa non si è caricata. Ricarica la pagina.', zoomIn: 'Ingrandisci', zoomOut: 'Riduci',
    locate: 'Mostra la mia posizione', locateRefused: 'Posizione rifiutata. Puoi autorizzarla nelle impostazioni del browser.', locateFail: 'Posizione non trovata. Riprova.', locateOutside: 'Sei fuori dalla mappa, che copre solo Marsiglia.', locateNone: 'Questo browser non permette di localizzarti.',
    hoursOf: {
      seasonal: 'Orari generali dei parchi comunali: 7:00–19:00 da settembre a maggio, 7:00–21:00 da giugno ad agosto', late: '6:30–21:00 tutto l’anno', pharo: '7:00–21:00 tutto l’anno', always: 'Aperto giorno e notte',
      varies: 'Variabili secondo la data, vedi la fonte', mucem: 'Tutti i giorni tranne il martedì, dalle 10:00. Chiude alle 18:00 in inverno, più tardi in estate'
    },
    sportNames: { fitness: 'Street workout', petanque: 'Pétanque e bocce', pingpong: 'Ping-pong', basket: 'Basket', multi: 'Campo polivalente', skate: 'Skate' },
    notes: {
      sisters: 'Gratuito. Orto condiviso, area giochi e tavoli da picnic.', playpicnic: 'Gratuito. Area giochi e area picnic.', saintmarcel: 'Gratuito. Area giochi, campo sportivo e campo da bocce.', royfarm: 'Ingresso gratuito negli orari del mercato della fattoria. Anche il lunedì 17:00–18:30 a luglio e agosto; il mercoledì fino alle 18:00 da novembre a febbraio.', colletfarm: 'Aperta gratuitamente al pubblico in questi orari. Da verificare prima di andare.', cascade: 'Gratuito, senza prenotazione.', mac: 'Collezioni permanenti gratuite, mostre temporanee a pagamento. Chiuso il lunedì.', castellane: 'Ingresso gratuito, dentro la stazione della metro. Chiusa nel fine settimana.', medusa: 'Gratuito. Mostre, letture, musica, danza e dibattiti.',
      cityfree: 'Attrezzatura ad accesso libero, secondo la Città di Marsiglia.', cityPart: 'Una parte delle attrezzature è ad accesso libero secondo la Città di Marsiglia. Il resto viene da altre fonti pubbliche e non è stato verificato sul posto.', tourism: 'Accesso gratuito, secondo l’ufficio del turismo.', bowl: 'Accesso gratuito, secondo la Città di Marsiglia. Alcune fasce orarie sono riservate alla BMX, vedi la fonte.', cityapprox: 'Attrezzatura ad accesso libero, secondo la Città di Marsiglia. Posizione approssimativa sulla mappa.',
      sportOsm: 'OpenStreetMap colloca questa attrezzatura in uno spazio pubblico. Accesso e stato non verificati sul posto.', sportRegister: 'Indicato ad accesso libero nel registro nazionale francese degli impianti sportivi. Accesso e stato non verificati sul posto.',
      library: 'Ingresso libero, senza iscrizione. Chiuso il lunedì e nei giorni festivi.', archives: 'Mostre e servizi gratuiti per tutti. Orari da verificare.', museum: 'Collezioni permanenti gratuite. Chiuso il lunedì.',
      mucem: 'Gli spazi esterni del forte e il passaggio attraverso il museo sono gratuiti. Le mostre sono a pagamento.', church: 'Ingresso gratuito. Luogo di culto.',
      friche: 'Sito culturale con area giochi e sport. Alcuni spettacoli sono a pagamento. Condizioni di accesso da verificare.', levat: 'Diventa un parco comunale il 1° gennaio 2027. Condizioni di accesso da verificare.'
    }
  }
};
