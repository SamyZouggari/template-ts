import './index.css';
import { ClockModel } from './clock-model';
import { ClockView } from './clock-view';
import { ClockController } from './clock-controller';

const model = new ClockModel();
const view = new ClockView();
const controller = new ClockController(model, view);
controller.start();
