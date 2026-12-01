import { ClockMode } from './clock-mode-helper';

export class ClockModel {
    private time : Date;
    private mode : ClockMode;
    private lightsOn : boolean;
    private listeners : (() => void)[];


    constructor() {
        this.time = new Date();
        this.mode = ClockMode.NOTHING_BLINK;
        this.lightsOn = false;
        this.listeners = [];
    }

    public getTime() : Date {
        return this.time;
    }

    public setTime(time : Date) : void {
        this.time = time;
        this.notifyListeners();
    }

    public getMode() : ClockMode {
        return this.mode;
    }

    public setMode(mode : ClockMode) : void {
        this.mode = mode;
        this.notifyListeners();
    }

    public isLightsOn() : boolean {
        return this.lightsOn;
    }

    public setLightsOn(lightsOn : boolean) : void {
        this.lightsOn = lightsOn;
        this.notifyListeners();
    }

    public tick() : void {
        this.time = new Date(this.time.getTime() + 1000);
        this.notifyListeners();
    }

    public nextMode() : void {
        this.mode = (this.mode + 1)%3;
        this.notifyListeners();
    }

    public increase() : void {
        switch (this.mode) {
            case ClockMode.NOTHING_BLINK:
                break;
            case ClockMode.MINUTES_BLINK:
                this.time.setMinutes(this.time.getMinutes() + 1);
                break;
            case ClockMode.HOURS_BLINK:
                this.time.setHours(this.time.getHours() + 1);
                break;
        }
        this.notifyListeners();
    }

    public addListener(listener: () => void) : void {
        this.listeners.push(listener);
    }

    private notifyListeners() : void {
        for (const listener of this.listeners) {
            listener();
        }
    }
}