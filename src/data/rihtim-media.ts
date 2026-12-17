/**
 * RIHTIM screenshots: the first sixteen on the Steam page, same order (1920x1080, downloaded from
 * the store on 2026-12-17). The seventeenth is a second shot of the terrace and is left out.
 * Alt texts describe only what is visible in each image.
 */
import kioskFront from '../assets/rihtim/screenshots/01_kiosk_front.jpg';
import cashRegister from '../assets/rihtim/screenshots/02_cash_register.jpg';
import supplyShop from '../assets/rihtim/screenshots/03_supply_shop.jpg';
import ferryAtPier from '../assets/rihtim/screenshots/04_ferry_at_pier.jpg';
import catAndCustomer from '../assets/rihtim/screenshots/05_cat_and_customer.jpg';
import kioskSide from '../assets/rihtim/screenshots/06_kiosk_side.jpg';
import doner from '../assets/rihtim/screenshots/07_doner.jpg';
import pierRush from '../assets/rihtim/screenshots/08_pier_rush.jpg';
import quayBench from '../assets/rihtim/screenshots/09_quay_bench.jpg';
import pigeons from '../assets/rihtim/screenshots/10_pigeons.jpg';
import busTerminal from '../assets/rihtim/screenshots/11_bus_terminal.jpg';
import reviews from '../assets/rihtim/screenshots/12_reviews.jpg';
import musicPlayer from '../assets/rihtim/screenshots/13_music_player.jpg';
import donerWrap from '../assets/rihtim/screenshots/14_doner_wrap.jpg';
import terrace from '../assets/rihtim/screenshots/15_terrace.jpg';
import tea from '../assets/rihtim/screenshots/16_tea.jpg';

export const screenshots: { src: ImageMetadata; alt: string; name: string }[] = [
  { src: kioskFront, name: 'kiosk_front', alt: 'RIHTIM: the Rıhtım Büfe kiosk at night under its lit red sign, customers along the counter and at the tables beside it, snow falling.' },
  { src: cashRegister, name: 'cash_register', alt: 'RIHTIM: a cash register with its drawer open on rows of Turkish lira notes, the display reading “RIHTIM BÜFE DRAWER OPEN”.' },
  { src: supplyShop, name: 'supply_shop', alt: 'RIHTIM: the kiosk’s beige CRT computer showing a yellow shopping site with supplies priced in YTL, the pier building behind it.' },
  { src: ferryAtPier, name: 'ferry_at_pier', alt: 'RIHTIM: a white ferry moored at the lit Kadıköy pier at night, seen from above the water.' },
  { src: catAndCustomer, name: 'cat_and_customer', alt: 'RIHTIM: a tabby cat standing on the counter, nose to nose with a customer holding a sandwich.' },
  { src: kioskSide, name: 'kiosk_side', alt: 'RIHTIM: the kiosk seen from the side at night, customers on stools at the counter and cats on the pavement.' },
  { src: doner, name: 'doner', alt: 'RIHTIM: a döner spit up close, a long knife carving slices into a scoop held under it.' },
  { src: pierRush, name: 'pier_rush', alt: 'RIHTIM: a crowd walking out of the Karaköy Eminönü pier building under red LED departure boards.' },
  { src: quayBench, name: 'quay_bench', alt: 'RIHTIM: a man on a bench by the quay railing watching a lit ferry come in, gulls overhead and snow falling.' },
  { src: pigeons, name: 'pigeons', alt: 'RIHTIM: pigeons taking off along the quay railing, a ferry out of focus behind them.' },
  { src: busTerminal, name: 'bus_terminal', alt: 'RIHTIM: the bus terminal at night from above, green buses lined up at the stops.' },
  { src: reviews, name: 'reviews', alt: 'RIHTIM: the kiosk computer showing a review page where Rıhtım Büfe is rated 4.5 stars, with customer reviews listed below.' },
  { src: musicPlayer, name: 'music_player', alt: 'RIHTIM: the kiosk computer playing a song from a long playlist in a music player.' },
  { src: donerWrap, name: 'doner_wrap', alt: 'RIHTIM: an open flatbread topped with döner meat, greens, onion and tomato on the prep counter, customers waiting at the window behind it.' },
  { src: terrace, name: 'terrace', alt: 'RIHTIM: the terrace at night, customers at tables under red Rıhtım Büfe umbrellas and patio heaters.' },
  { src: tea, name: 'tea', alt: 'RIHTIM: a glass of tea being filled from a steel tea urn, more tea glasses on saucers beside it and the quay behind.' },
];
