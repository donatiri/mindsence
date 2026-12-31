// Settings you may want to change.
const CONFIG = {
  // Address that receives suggestions. While it is empty, the form lets people copy their text instead.
  suggestEmail: 'contact@mindsence.fr',
  // To add a city: one line here and its two data files. The first city is shown at slargo/, the others at slargo/#<key>.
  // name: in each site language. town: written at the end of a copied address.
  cities: {
    marseille: {
      name: { fr: 'Marseille', en: 'Marseille', it: 'Marsiglia', pt: 'Marselha' }, town: 'Marseille',
      center: [43.2925, 5.3795], zoom: 13, bounds: [[43.195, 5.27], [43.40, 5.54]], places: 'data/places.json', map: 'data/basemap.json'
    },
    bruxelles: {
      name: { fr: 'Bruxelles', en: 'Brussels', it: 'Bruxelles', pt: 'Bruxelas' }, town: 'Bruxelles',
      center: [50.846, 4.357], zoom: 13, bounds: [[50.75, 4.22], [50.93, 4.51]], places: 'data/places-bruxelles.json', map: 'data/basemap-bruxelles.json'
    },
    lisbonne: {
      name: { fr: 'Lisbonne', en: 'Lisbon', it: 'Lisbona', pt: 'Lisboa' }, town: 'Lisboa',
      center: [38.7135, -9.1394], zoom: 13, bounds: [[38.68, -9.24], [38.81, -9.08]], places: 'data/places-lisbonne.json', map: 'data/basemap-lisbonne.json'
    },
    bologne: {
      name: { fr: 'Bologne', en: 'Bologna', it: 'Bologna', pt: 'Bolonha' }, town: 'Bologna',
      center: [44.4938, 11.3430], zoom: 13, bounds: [[44.41, 11.22], [44.57, 11.45]], places: 'data/places-bologne.json', map: 'data/basemap-bologne.json'
    }
  }
};
