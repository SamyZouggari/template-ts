```mermaid
classDiagram
    class ClockModel {
        -Date time
        -ClockMode mode
        -boolean lightsOn
        -Function[] listeners
        -notifyListeners() void
        +getTime() Date
        +setTime(time: Date) void
        +getMode() ClockMode
        +setMode(mode: ClockMode) void
        +isLightsOn() boolean
        +setLightsOn(lightsOn: boolean) void
        +tick() void
        +nextMode() void
        +increase() void
        +addListener(listener: Function) void
    }

    class ClockView {
        -HTMLElement clockBox
        -HTMLElement hours
        -HTMLElement minutes
        -HTMLElement seconds
        -HTMLElement modeButton
        -HTMLElement lightsButton
        -HTMLElement increaseButton
        +render(time: Date, mode: ClockMode, lights: boolean) void
        +renderTime(time: Date) void
        +renderMode(mode: ClockMode) void
        +renderLights(lightsOn: boolean) void
        -twoDigits(num: number) string
        +onModeButtonClick(callback: Function) void
        +onLightsButtonClick(callback: Function) void
        +onIncreaseButtonClick(callback: Function) void
    }
    class ClockController {
        -ClockModel model
        -ClockView view
        -update() void
        +constructor(model: ClockModel, view: ClockView)
        +start() void
    }

    class ClockMode {
        <<enumeration>>
        NOTHING_BLINK
        HOURS_BLINK
        MINUTES_BLINK
    }

    ClockController --> ClockModel : model
    ClockController --> ClockView : view
    ClockModel --> ClockMode : mode
    ClockView ..> ClockMode : uses
```