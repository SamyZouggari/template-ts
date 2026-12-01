import { ClockMode } from './clock-mode-helper';

export class ClockView {
    private clockBox : HTMLElement;
    private hours : HTMLElement;
    private minutes : HTMLElement;
    private seconds : HTMLElement;
    private modeButton : HTMLElement;
    private lightsButton : HTMLElement;
    private increaseButton : HTMLElement;

    constructor(){
        this.clockBox = document.getElementById("clock-box")!;
        this.hours = document.getElementById("hours")!;
        this.minutes = document.getElementById("minutes")!;
        this.seconds = document.getElementById("seconds")!;
        this.modeButton = document.getElementById("mode")!;
        this.lightsButton = document.getElementById("lights")!;
        this.increaseButton = document.getElementById("increase")!;
    }

    public render(time: Date, mode: ClockMode, lights: boolean): void {
        this.renderTime(time);
        this.renderMode(mode);
        this.renderLights(lights);
    }

    private twoDigits(num: number): string {
        return num < 10 ? "0" + num : "" + num;
    }

    public renderTime(time: Date): void {
        this.hours.textContent = this.twoDigits(time.getHours());
        this.minutes.textContent = this.twoDigits(time.getMinutes());
        this.seconds.textContent = this.twoDigits(time.getSeconds());
    }

    public renderLights(lightsOn: boolean): void {
        if (lightsOn) {
            this.clockBox.style.backgroundColor = "#FBE106";
        } else {
            this.clockBox.style.backgroundColor = "#FFFFFF";
        }
    }

    public renderMode(mode: ClockMode): void {
        this.hours.classList.toggle("blink", mode === ClockMode.HOURS_BLINK);
        this.minutes.classList.toggle("blink", mode === ClockMode.MINUTES_BLINK);
    }
            

    public onModeButtonClick(callback: () => void): void {
        this.modeButton.addEventListener("click", callback);
    }

    public onLightsButtonClick(callback: () => void): void {
        this.lightsButton.addEventListener("click", callback);
    }

    public onIncreaseButtonClick(callback: () => void): void {
        this.increaseButton.addEventListener("click", callback);
    }
}