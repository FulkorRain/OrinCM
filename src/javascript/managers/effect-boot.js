import '../../styles/effects.css';
import '../../styles/mobile-inspect.css';
import {installBait} from './inspect-bait.js';
import { installMobileInspect } from './mobile-inspect.js';
import { director } from './director.js';
import { runPageVisit } from './page-visit.js';
import './banner-manager.js';

runPageVisit();
installBait();
installMobileInspect();
director.start();