// Innhold hentet fra byggmesterevensen.no (tekster, bilder, ansatte og priser).

export const contact = {
  phone: '480 37 172',
  phoneHref: 'tel:+4748037172',
  email: 'post@byggmesterevensen.no',
  address: 'Kollerøysveien 25 A, 1425 Ski',
  org: '988 682 055 MVA',
  facebook: 'https://www.facebook.com/byggmesterevensen.no',
  google: 'https://www.google.com/maps/search/?api=1&query=Byggmester+Evensen+AS',
};

// Samme menypunkter som originalen. Kun Tjenester og Om oss har egne sider i denne versjonen.
export const nav = [
  { label: 'Julejakten' },
  { label: 'Tjenester', href: '/tjenester/' },
  { label: 'Prosjekter' },
  { label: 'Fra byggeplassen' },
  { label: 'Om oss', href: '/om-oss/' },
  { label: 'Jobb hos oss' },
];

const B = (f) => `/assets/bilder/${f}`;

export const services = [
  {
    slug: 'tilbygg-og-pabygg',
    title: 'Tilbygg og påbygg',
    short: 'Mer plass uten å flytte. Vi tegner, søker og bygger – og får nytt og gammelt til å henge sammen.',
    long: 'Trenger familien mer plass, er et tilbygg eller påbygg ofte et bedre alternativ enn å flytte. Vi ser på hva som er mulig på eiendommen din, tegner løsningen, søker kommunen og bygger – slik at det nye ser ut som det alltid har hørt til.',
    points: ['Tilbygg på bakkeplan', 'Påbygg og ny etasje', 'Terrasse og takterrasse', 'Overgang mellom nytt og gammelt'],
    img: B('terrasse-luftfoto.jpg'),
    alt: 'Enebolig med ny terrasse og takterrasse, sett fra lufta',
    form: 'Tilbygg eller påbygg',
  },
  {
    slug: 'ombygging-og-oppussing',
    title: 'Ombygging og oppussing',
    short: 'Ny planløsning, nytt kjøkken eller en helt ny start for et hus fra 50- og 60-tallet.',
    long: 'Mange hus fra 50- og 60-tallet har gode bein, men en planløsning som ikke passer slik vi bor i dag. Vi flytter vegger, bygger nye kjøkken og gir eldre boliger en ny start – med respekt for huset som står der.',
    points: ['Ny planløsning', 'Kjøkken og stue', 'Totalrenovering av eldre hus', 'Snekkerarbeid i gammel stil'],
    img: B('sveitserhus.jpg'),
    alt: 'Hvitt sveitserhus med nye detaljer og snekkerarbeid',
    form: 'Ombygging eller oppussing',
  },
  {
    slug: 'bad-og-vaskerom',
    title: 'Bad og vaskerom',
    short: 'Våtrom med egen murer og flislegger i huset, bygget etter våtromsnormen.',
    long: 'Våtrom er et av fagene der det ikke er rom for snarveier. Vi har egen murer og flislegger i huset, og bygger etter våtromsnormen – med dokumentasjon du kan legge i Boligmappa.',
    points: ['Nytt bad fra grunnen', 'Vaskerom og kjellerbad', 'Membran og flislegging', 'Dokumentasjon etter våtromsnormen'],
    img: B('kjokken-ferdig.jpg'),
    alt: 'Ferdig interiør med nytt gulv – og en fornøyd gjeng',
    form: 'Bad eller vaskerom',
  },
  {
    slug: 'tak-kledning-og-vinduer',
    title: 'Tak, kledning og vinduer',
    short: 'Et tett og vakkert klimaskall som holder i mange år til.',
    long: 'Tak, kledning og vinduer beskytter alt det andre. Vi skifter takbelegg, legger ny kledning og bytter vinduer – og gir huset et ansiktsløft samtidig som det blir tettere.',
    points: ['Nytt tak og takbelegg', 'Ny kledning', 'Vindus- og dørskifte', 'Lekting og lufting'],
    img: B('nytt-tak-svart.jpg'),
    alt: 'Enebolig med nytt svart takbelegg, sett ovenfra',
    form: 'Tak, kledning eller vinduer',
  },
  {
    slug: 'etterisolering-og-energi',
    title: 'Etterisolering og energi',
    short: 'Våre prosjektledere er godkjente energirådgivere hos Enova, og hjelper deg med tiltak og tilskudd.',
    long: 'Et godt isolert hus er billigere å varme opp og bedre å bo i. Prosjektlederne våre er godkjente energirådgivere hos Enova, og hjelper deg å finne tiltakene som lønner seg – og tilskuddene du kan ha krav på.',
    points: ['Tilleggsisolering av vegger og tak', 'Energirådgivning', 'Hjelp med Enova-tilskudd', 'Tettere og varmere hus'],
    img: B('bindingsverk-drone.jpg'),
    alt: 'To tømrere ligger i et nytt bindingsverk, sett ovenfra',
    form: 'Etterisolering og energi',
  },
  {
    slug: 'tegning-og-soknad',
    title: 'Tegning og søknad',
    short: 'Fra forhåndsvurdering til vedtak fra kommunen – vi tar papirarbeidet.',
    long: 'Den som tegner og planlegger prosjektet ditt, er også med og bygger det. Vi gjør forhåndsvurderingen, måler opp huset, tegner, sender byggesøknad med nabovarsel og følger saken helt til ferdigattest – til faste priser.',
    points: ['Forhåndsvurdering', 'Oppmåling og tegninger', 'Byggesøknad og nabovarsel', 'Ferdigattest'],
    img: B('moderne-bolig.jpg'),
    alt: 'Moderne bolig i tre med terrasse og trapp',
    form: 'Tegning og søknad',
  },
];

export const process = [
  { title: 'Befaring', text: 'Vi kommer hjem til deg, ser på huset og hører på ønskene dine. Uforpliktende.' },
  { title: 'Tegning og søknad', text: 'Trengs det, tegner vi og søker for deg, og følger opp til vedtaket er klart.' },
  { title: 'Fastpris og plan', text: 'Du får et tydelig tilbud og vet hva som skal skje – og når.' },
  { title: 'Bygging og overlevering', text: 'Våre egne folk bygger. Vi avslutter med ferdigattest og dokumentasjon i Boligmappa.' },
];

export const projects = [
  { title: 'Ny terrasse og takterrasse', text: 'Store uteplasser på flere nivåer, med rekkverk og trapp i tre.', img: B('terrasse-luftfoto.jpg'), w: 1360, h: 765 },
  { title: 'Sveitserhus i ny drakt', text: 'Klassisk hus med detaljer og snekkerarbeid i gammel stil.', img: B('sveitserhus.jpg'), w: 765, h: 1020 },
  { title: 'Nytt tak', text: 'Nytt takbelegg og ny takterrasse på en enebolig.', img: B('nytt-tak-svart.jpg'), w: 1360, h: 765 },
  { title: 'Nytt kjøkken', text: 'Kjøkken og gulv klart til bruk – og en gjeng som er fornøyd med resultatet.', img: B('kjokken-ferdig.jpg'), w: 765, h: 1020 },
  { title: 'Moderne bolig i tre', text: 'Kledning, terrasse og trapp i tre mot store glassflater.', img: B('moderne-bolig.jpg'), w: 960, h: 720 },
  { title: 'Tak under arbeid', text: 'Gammelt tak av, nye lekter og nytt belegg på.', img: B('nytt-tak-arbeid.jpg'), w: 1360, h: 765 },
];

export const drones = [
  { id: 'UJYxzuTQqFs', title: 'Kjøyakollveien 12', text: 'Tilleggsisolerte vegger og tak, nye vinduer, ny kledning og taktekking.' },
  { id: 'gdEiZpo_-v8', title: 'Kruttmølleveien 53', text: 'Ny takterrasse skåret ned i eksisterende tak, nye plattinger, nytt kjøkken, trapp og stue.' },
];

export const crewPhotos = [
  { img: B('limtre-baering.jpg'), alt: 'To tømrere bærer limtrebjelker på byggeplassen' },
  { img: B('bindingsverk-drone.jpg'), alt: 'To tømrere ligger i et nytt bindingsverk, sett ovenfra' },
  { img: B('kledning-saging.jpg'), alt: 'Tømrer sager i kledning med sirkelsag' },
];

const caricatures = ['dag-eivind', 'morten', 'carl-robert', 'niels-bo', 'eirik', 'nils', 'katinka', 'dan',
  'pal', 'sebastian', 'filmon', 'rolland', 'christopher', 'tobias', 'daniel'];

const person = (name, role, file, bio, group) => {
  const base = file.replace('.jpg', '');
  return {
    name, role, bio, group,
    img: `/assets/ansatte/${file}`,
    cari: caricatures.includes(base) ? `/assets/ansatte/karikatur/${file}` : null,
  };
};

export const owners = [
  person('Dag Eivind', 'Daglig leder, tegning og byggesøknad – medeier', 'dag-eivind.jpg', 'Tegning, byggesøknad og prosjektering. Tømrer med svennebrev fra 2009, og med fra oppstarten i 2005.'),
  person('Morten', 'Tømrermester og prosjektleder – medeier', 'morten.jpg', 'Mesterbrev i 2019 og lang erfaring som flislegger. Våtrom er hans spesialfelt – og han har vært med siden 2005.'),
  person('Carl Robert', 'Tømrerbas – medeier', 'carl-robert.jpg', 'Biloppretter som ble tømrer, med svennebrev fra 2020. Har et ekstra godt øye for detaljer, og har ansvar for Boligmappa.'),
];

export const team = [
  person('Niels-Bo', 'Utførende prosjektleder', 'niels-bo.jpg', '', 'leder'),
  person('Eirik', 'Salg og prosjektleder', 'eirik.jpg', '', 'leder'),
  person('Nils', 'Tømrerbas', 'nils.jpg', '', 'bas'),
  person('Katinka', 'Tømrerbas', 'katinka.jpg', '', 'bas'),
  person('Dan', 'Tømrerbas, forskaling og gulvstøp', 'dan.jpg', '', 'bas'),
  person('Rolland', 'Tømrerbas', 'rolland.jpg', '', 'bas'),
  person('Pål', 'Tømrer', 'pal.jpg', '', 'tomrer'),
  person('Sebastian', 'Tømrer', 'sebastian.jpg', '', 'tomrer'),
  person('Jørgen', 'Tømrer', 'jorgen.jpg', '', 'tomrer'),
  person('Filmon', 'Tømrer', 'filmon.jpg', '', 'tomrer'),
  person('Daniel Myhre', 'Voksenlærling', 'daniel-myhre.jpg', '', 'laerling'),
  person('Christopher', 'Voksenlærling', 'christopher.jpg', '', 'laerling'),
  person('Daniel', 'Voksenlærling', 'daniel.jpg', '', 'laerling'),
  person('André', 'Voksenlærling', 'andre.jpg', '', 'laerling'),
  person('Scott', 'Tømrerlærling', 'scott.jpg', '', 'laerling'),
  person('Alexander', 'Tømrerlærling', 'alexander.jpg', '', 'laerling'),
  person('Tobias', 'Tømrerlærling', 'tobias.jpg', '', 'laerling'),
];

export const prices = [
  { title: 'Forhåndsvurdering', text: 'Hva er mulig på eiendommen din, etter reguleringsplan og lovverk? Du får en kort rapport.', price: 7500 },
  { title: 'Eksisterende situasjon', text: 'Oppmåling og tegning av boligen slik den er i dag.', price: 25000 },
  { title: 'Ny situasjon', text: 'Tegninger av tilbygget, påbygget eller ombyggingen – i dialog med deg.', price: 25000 },
  { title: 'Byggesøknad', text: 'Søknad med nabovarsel, fulgt opp til vedtak.', price: 25000 },
  { title: 'Ferdigattest', text: 'Avslutning av saken hos kommunen.', price: 10000 },
];

export const facts = [
  { big: 'Siden 2005', small: 'Over 20 år med eksisterende boliger' },
  { big: '20 fagfolk', small: 'Tømrere, murer, flislegger og prosjektledere' },
  { big: 'Mesterbedrift', small: 'Tømrermester og svennebrev i gjengen' },
  { big: 'Energirådgivere', small: 'Godkjent hos Enova' },
  { big: 'Lærebedrift', small: 'Vi utdanner neste generasjon' },
];

export const formOptions = ['Tilbygg eller påbygg', 'Ombygging eller oppussing', 'Bad eller vaskerom', 'Tak, kledning eller vinduer', 'Etterisolering og energi', 'Tegning og søknad', 'Noe annet'];

export const kr = (n) => n.toLocaleString('nb-NO').replace(/ /g, ' ') + ' kr';
