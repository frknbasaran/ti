/**
 * RIHTIM press kit imagery. Source: the press kit folder on Google Drive (game.pressKitDrive in
 * ./rihtim.ts), downloaded 2026-12-17: 01-Artwork, 02-Demo and 03-Full-Game, same file names.
 * The folder also has the trailer, two gameplay edits and the fact sheet PDFs; the page links them.
 * When the folder changes, copy the new files to src/assets/rihtim/presskit/ and update the lists.
 * Alt texts describe only what is visible in each image.
 */
import kiosk from '../assets/rihtim/presskit/demo/01-Kiosk.jpg';
import sucuk from '../assets/rihtim/presskit/demo/02-Sucuk.jpg';
import tost from '../assets/rihtim/presskit/demo/03-Tost.jpg';
import ferryRush from '../assets/rihtim/presskit/demo/04-Ferry-Rush.jpg';
import quayCats from '../assets/rihtim/presskit/demo/05-Quay-Cats.jpg';
import waterfront from '../assets/rihtim/presskit/demo/06-Waterfront.jpg';
import pigeons from '../assets/rihtim/presskit/demo/07-Pigeons.jpg';
import expandedKiosk from '../assets/rihtim/presskit/full/01-Expanded-Kiosk.jpg';
import doner from '../assets/rihtim/presskit/full/02-Doner.jpg';
import garnishes from '../assets/rihtim/presskit/full/03-Garnishes.jpg';
import tea from '../assets/rihtim/presskit/full/04-Tea.jpg';
import counterCat from '../assets/rihtim/presskit/full/05-Counter-Cat.jpg';
import terrace from '../assets/rihtim/presskit/full/06-Terrace.jpg';
import eveningService from '../assets/rihtim/presskit/full/07-Evening-Service.jpg';
import waferSale from '../assets/rihtim/presskit/full/08-Wafer-Sale.jpg';
import prepaidCard from '../assets/rihtim/presskit/full/09-Prepaid-Card.jpg';
import counterRack from '../assets/rihtim/presskit/full/10-Counter-Rack.jpg';
import keyArt from '../assets/rihtim/presskit/art/RIHTIM-Key-Art.png';
import logo from '../assets/rihtim/presskit/art/RIHTIM-Logo.png';
import poster from '../assets/rihtim/presskit/art/RIHTIM-Poster.png';
import wide from '../assets/rihtim/presskit/art/RIHTIM-Wide-No-Logo.png';
import trailerThumb from '../assets/rihtim/presskit/art/RIHTIM-Trailer-Thumbnail.jpg';
import icon from '../assets/rihtim/presskit/art/RIHTIM-Icon.png';

// `?url` imports emit the untouched original file, used for full-size press downloads.
import kioskFile from '../assets/rihtim/presskit/demo/01-Kiosk.jpg?url';
import sucukFile from '../assets/rihtim/presskit/demo/02-Sucuk.jpg?url';
import tostFile from '../assets/rihtim/presskit/demo/03-Tost.jpg?url';
import ferryRushFile from '../assets/rihtim/presskit/demo/04-Ferry-Rush.jpg?url';
import quayCatsFile from '../assets/rihtim/presskit/demo/05-Quay-Cats.jpg?url';
import waterfrontFile from '../assets/rihtim/presskit/demo/06-Waterfront.jpg?url';
import pigeonsFile from '../assets/rihtim/presskit/demo/07-Pigeons.jpg?url';
import expandedKioskFile from '../assets/rihtim/presskit/full/01-Expanded-Kiosk.jpg?url';
import donerFile from '../assets/rihtim/presskit/full/02-Doner.jpg?url';
import garnishesFile from '../assets/rihtim/presskit/full/03-Garnishes.jpg?url';
import teaFile from '../assets/rihtim/presskit/full/04-Tea.jpg?url';
import counterCatFile from '../assets/rihtim/presskit/full/05-Counter-Cat.jpg?url';
import terraceFile from '../assets/rihtim/presskit/full/06-Terrace.jpg?url';
import eveningServiceFile from '../assets/rihtim/presskit/full/07-Evening-Service.jpg?url';
import waferSaleFile from '../assets/rihtim/presskit/full/08-Wafer-Sale.jpg?url';
import prepaidCardFile from '../assets/rihtim/presskit/full/09-Prepaid-Card.jpg?url';
import counterRackFile from '../assets/rihtim/presskit/full/10-Counter-Rack.jpg?url';
import keyArtFile from '../assets/rihtim/presskit/art/RIHTIM-Key-Art.png?url';
import logoFile from '../assets/rihtim/presskit/art/RIHTIM-Logo.png?url';
import posterFile from '../assets/rihtim/presskit/art/RIHTIM-Poster.png?url';
import wideFile from '../assets/rihtim/presskit/art/RIHTIM-Wide-No-Logo.png?url';
import trailerThumbFile from '../assets/rihtim/presskit/art/RIHTIM-Trailer-Thumbnail.jpg?url';
import iconFile from '../assets/rihtim/presskit/art/RIHTIM-Icon.png?url';

type Shot = { src: ImageMetadata; file: string; alt: string; name: string };

export const demoScreenshots: Shot[] = [
  { src: kiosk, file: kioskFile, name: '01-Kiosk', alt: 'RIHTIM: the small brick Rıhtım Büfe kiosk at night with a single serving window, customers on stools along the counter and a cat on the pavement.' },
  { src: sucuk, file: sucukFile, name: '02-Sucuk', alt: 'RIHTIM: slices of sucuk and a slice of bread on the sandwich press, a tray of cheese beside it.' },
  { src: tost, file: tostFile, name: '03-Tost', alt: 'RIHTIM: three tosts being put together on the press, bread topped with sucuk and cheese.' },
  { src: ferryRush, file: ferryRushFile, name: '04-Ferry-Rush', alt: 'RIHTIM: a crowd walking out of the Karaköy Eminönü pier building under red LED departure boards.' },
  { src: quayCats, file: quayCatsFile, name: '05-Quay-Cats', alt: 'RIHTIM: a customer on a stool at the kiosk window while a woman crouches to pet two cats on the pavement.' },
  { src: waterfront, file: waterfrontFile, name: '06-Waterfront', alt: 'RIHTIM: a man on a bench by the quay railing watching a lit ferry come in, gulls overhead and snow falling.' },
  { src: pigeons, file: pigeonsFile, name: '07-Pigeons', alt: 'RIHTIM: pigeons taking off along the quay railing, a ferry out of focus behind them.' },
];

export const fullGameScreenshots: Shot[] = [
  { src: expandedKiosk, file: expandedKioskFile, name: '01-Expanded-Kiosk', alt: 'RIHTIM: the expanded kiosk at night under its lit red sign, staff behind a long counter and customers at the tables beside it.' },
  { src: doner, file: donerFile, name: '02-Doner', alt: 'RIHTIM: a döner spit up close, a long knife carving slices into a scoop held under it.' },
  { src: garnishes, file: garnishesFile, name: '03-Garnishes', alt: 'RIHTIM: an open flatbread topped with döner meat, greens, onion and tomato on the prep counter, customers waiting at the window behind it.' },
  { src: tea, file: teaFile, name: '04-Tea', alt: 'RIHTIM: a glass of tea being filled from a steel tea urn, more tea glasses on saucers beside it and the quay behind.' },
  { src: counterCat, file: counterCatFile, name: '05-Counter-Cat', alt: 'RIHTIM: a tabby cat standing on the counter, nose to nose with a customer holding a sandwich.' },
  { src: terrace, file: terraceFile, name: '06-Terrace', alt: 'RIHTIM: the terrace at night, customers at tables under red Rıhtım Büfe umbrellas and patio heaters.' },
  { src: eveningService, file: eveningServiceFile, name: '07-Evening-Service', alt: 'RIHTIM: the terrace up close in the evening, customers eating at red tables between patio heaters.' },
  { src: waferSale, file: waferSaleFile, name: '08-Wafer-Sale', alt: 'RIHTIM: a customer at the serving window in daylight, holding out a banknote for a chocolate wafer.' },
  { src: prepaidCard, file: prepaidCardFile, name: '09-Prepaid-Card', alt: 'RIHTIM: a customer at the serving window paying for a 100-unit prepaid phone card.' },
  { src: counterRack, file: counterRackFile, name: '10-Counter-Rack', alt: 'RIHTIM: a counter rack of crisps, sunflower seeds, wafers and gum next to a board of prepaid phone cards.' },
];

export const art: Shot[] = [
  { src: keyArt, file: keyArtFile, name: 'Key art', alt: 'RIHTIM key art: the logo beside a customer and a ginger cat at the kiosk counter, with a glass of tea, a döner sandwich and a ferry behind them.' },
  { src: logo, file: logoFile, name: 'Logo', alt: 'RIHTIM: Istanbul Kiosk Simulator logo: black block letters on torn paper with a drawn seagull.' },
  { src: poster, file: posterFile, name: 'Vertical poster', alt: 'RIHTIM vertical poster: the customer and the ginger cat at the counter with the logo below them.' },
  { src: wide, file: wideFile, name: 'Wide artwork, no logo', alt: 'RIHTIM wide artwork without the logo: the quay at night with the customer, the cat and the döner spit at the right.' },
  { src: trailerThumb, file: trailerThumbFile, name: 'Trailer thumbnail', alt: 'RIHTIM trailer thumbnail: the logo over a ferry moored at the Kadıköy pier, with the words “Official Trailer”.' },
  { src: icon, file: iconFile, name: 'Icon', alt: 'RIHTIM icon: the customer’s face with the ginger cat beside him.' },
];
