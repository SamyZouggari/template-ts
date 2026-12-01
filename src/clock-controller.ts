import { ClockModel } from "./clock-model";
import { ClockView } from "./clock-view";

export class ClockController {
    private model : ClockModel;
    private view : ClockView;

    constructor(model : ClockModel, view : ClockView) {
        this.model = model;
        this.view = view;
        this.model.addListener(() => this.update());
        this.view.onModeButtonClick(() => {
            this.model.nextMode();
        });
        this.view.onLightsButtonClick(() => {
            this.model.setLightsOn(!this.model.isLightsOn());
        });

        this.view.onIncreaseButtonClick(() => {
            this.model.increase();
        });
    }

    public start() : void {
        this.view.render(this.model.getTime(), this.model.getMode(), this.model.isLightsOn());
        setInterval(() => {
            this.model.tick();
        }, 1000);
    }

    private update() : void {
        this.view.render(this.model.getTime(), this.model.getMode(), this.model.isLightsOn());
    }
}