// Client list shown on the Home page, most recognisable names first.
// Only list a client here once written permission to use its name is on file.
// Clients without a `logo` show their name in type. To add a logo, put the
// file in src/images/clients/ and import it here. `background` fills the cell
// for logos that are drawn on a coloured box.
import ethonhurstLogo from '../images/clients/ethonhurst.webp';
import nafaLogo from '../images/clients/nafa.webp';
import otpVenturesLogo from '../images/clients/otp-ventures.webp';
import samaraCapitalLogo from '../images/clients/samara-capital.webp';
import araliVenturesLogo from '../images/clients/arali-ventures.webp';
import kitaraCapitalLogo from '../images/clients/kitara-capital.webp';
import profesCapitalLogo from '../images/clients/profes-capital.webp';
import soonicornVenturesLogo from '../images/clients/soonicorn-ventures.webp';
import sunriseLogo from '../images/clients/sunrise.webp';
import twoXCapitalLogo from '../images/clients/twox-capital.webp';
import hundredUnicornsLogo from '../images/clients/100unicorns.webp';
import axilorLogo from '../images/clients/axilor.webp';
import beamsLogo from '../images/clients/beams.webp';
import erayaCapitalLogo from '../images/clients/eraya-capital.webp';
import eximiusVcLogo from '../images/clients/eximius-vc.webp';
import infiniteCirclesLogo from '../images/clients/infinite-circles.webp';
import onterraCapitalLogo from '../images/clients/onterra-capital.webp';
import pegasusGrowthLogo from '../images/clients/pegasus-growth.webp';
import pointOneLogo from '../images/clients/point-one.webp';
import primeSecuritiesLogo from '../images/clients/prime-securities.webp';
import promoreLogo from '../images/clients/promore.webp';
import rgslGroupLogo from '../images/clients/rgsl-group.webp';
import theiaVenturesLogo from '../images/clients/theia-ventures.webp';
import turnaroundLogo from '../images/clients/turnaround.webp';
import vgCapitalLogo from '../images/clients/vg-capital.webp';
import axiaLogo from '../images/clients/axia.webp';
import dhavalVussonjiLogo from '../images/clients/dhaval-vussonji.webp';
import knightstoneCapitalLogo from '../images/clients/knightstone-capital.webp';
import matterhornLogo from '../images/clients/matterhorn.webp';
import sampattikaLogo from '../images/clients/sampattika.webp';
import tetrationLogo from '../images/clients/tetration.webp';

export const clients = [
  { id: 'prime-securities', name: 'Prime Securities', logo: primeSecuritiesLogo },
  { id: 'hyperface', name: 'Hyperface' },
  { id: '100unicorns', name: '100Unicorns', logo: hundredUnicornsLogo },
  { id: 'axilor', name: 'Axilor', logo: axilorLogo },
  { id: 'samara-capital', name: 'Samara Capital', logo: samaraCapitalLogo, background: '#3c525e' },
  { id: 'beams', name: 'Beams Fintech Fund', logo: beamsLogo },
  { id: 'turnaround', name: 'Turnaround Corporate Advisors', logo: turnaroundLogo },
  { id: 'etonhurst', name: 'Etonhurst', logo: ethonhurstLogo },
  { id: 'vg-capital', name: 'VG Capital', logo: vgCapitalLogo },
  { id: 'nafa', name: 'NAFA', logo: nafaLogo, background: '#000000' },
  { id: 'theia-ventures', name: 'Theia Ventures', logo: theiaVenturesLogo },
  { id: 'otp-ventures', name: 'OTP Ventures', logo: otpVenturesLogo },
  { id: 'eraya-capital', name: 'Eraya Capital', logo: erayaCapitalLogo },
  { id: 'point-one', name: 'Point One', logo: pointOneLogo },
  { id: 'arali-ventures', name: 'Arali Ventures', logo: araliVenturesLogo, background: '#f7f7f7' },
  { id: 'infinite-circles', name: 'Infinite Circles', logo: infiniteCirclesLogo },
  { id: 'kitara-capital', name: 'Kitara Capital', logo: kitaraCapitalLogo },
  { id: 'profes-capital', name: 'Profes Capital', logo: profesCapitalLogo, background: '#0a0b10' },
  { id: 'soonicorn-ventures', name: 'Soonicorn Ventures', logo: soonicornVenturesLogo, background: '#fbfdfa' },
  { id: 'sunrise', name: 'Sunrise', logo: sunriseLogo },
  { id: 'twox-capital', name: 'TwoX Capital', logo: twoXCapitalLogo },
  { id: 'eximius-vc', name: 'Eximius VC', logo: eximiusVcLogo },
  { id: 'rgsl-group', name: 'RGSL Group', logo: rgslGroupLogo },
  { id: 'pegasus-growth', name: 'Pegasus Growth', logo: pegasusGrowthLogo },
  { id: 'onterra-capital', name: 'Onterra Capital', logo: onterraCapitalLogo },
  { id: 'promore', name: 'Promore', logo: promoreLogo },
  { id: 'mitcon-credentia', name: 'MITCON Credentia Trusteeship' },
  { id: 'prime-research', name: 'Prime Research and Advisory' },
  { id: 'prime-litmus', name: 'Prime Litmus' },
  { id: '9unicorns', name: '9Unicorns' },
  { id: 'akalpya-capital', name: 'Akalpya Capital' },
  { id: 'nc-venture-partners', name: 'NC Venture Partners' },
  { id: 'zero-one-aif', name: 'Zero One AIF' },
  { id: 'superlatives-capital', name: 'Superlatives Capital' },
  { id: 'trinetra', name: 'Tetration Ventures (Trinetra Strategic)', logo: tetrationLogo, background: '#1e242e' },
  { id: 'value-angels', name: 'Value Angels Network' },
  { id: 'biiig', name: 'BIIIG Management' },
  { id: 'river-rocks', name: 'River Rocks' },
  { id: 'sampattika', name: 'Sampattika Fund', logo: sampattikaLogo },
  { id: 'dhaval-vussonji', name: 'Dhaval Vussonji & Partners', logo: dhavalVussonjiLogo },
  { id: 'matterhorn', name: 'Matterhorn', logo: matterhornLogo },
  { id: 'knightstone-capital', name: 'Knightstone Capital', logo: knightstoneCapitalLogo, background: '#385143' },
  { id: 'axia', name: 'Axia Asset Management', logo: axiaLogo, background: '#083b32' },
  { id: 'prayog-advisors', name: 'Prayog Advisors' },
  { id: 'relentless-it', name: 'Relentless IT' },
  { id: 'bharat-edge', name: 'Bharat Edge Group' },
];
