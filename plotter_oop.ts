type Point = number;
type Distance = number;
type Angle = number;

type Position = {
    x: Point;
    y: Point;
};

enum CarriageState {
    UP,
    DOWN
}

type LineColor = 'Black' | 'Red' | 'Green';

interface Logger {
    log(message: string): void;
}

class LogToConsole implements Logger {
    log(message: string): void {
        console.log(message);
    }
}

class Plotter {
    private position: Position = { x: 0, y: 0 };
    private angle: Angle = 0;
    private color: LineColor = 'Black';
    private carriageState: CarriageState = CarriageState.UP;
    private logger: Logger;

    constructor(logger: Logger) {
        this.logger = logger;
    }

    private colorName(color: LineColor): string {
        switch (color) {
            case 'Black':
                return 'чорный';
            case 'Red':
                return 'красный';
            case 'Green':
                return 'зелёный';
        }
    }

    private calcNewPosition(distance: Distance): Position {
        const angleInRads = this.angle * (Math.PI / 180);

        const x =
            this.position.x + distance * Math.cos(angleInRads);

        const y =
            this.position.y + distance * Math.sin(angleInRads);

        return {
            x: Math.round(x),
            y: Math.round(y)
        };
    }

    private drawLine(from: Position, to: Position): void {
        this.logger.log(
            `...Чертим линию из (${from.x}, ${from.y}) в (${to.x}, ${to.y}) используя ${this.colorName(this.color)} цвет.`
        );
    }

    move(distance: Distance): void {
        const newPosition = this.calcNewPosition(distance);

        if (this.carriageState === CarriageState.DOWN) {
            this.drawLine(this.position, newPosition);
        } else {
            this.logger.log(
                `Передвигаем на ${distance} от точки (${this.position.x}, ${this.position.y})`
            );
        }

        this.position = newPosition;
    }

    turn(angle: Angle): void {
        this.logger.log(`Поворачиваем на ${angle} градусов`);
        this.angle = (this.angle + angle) % 360;
    }

    carriageUp(): void {
        this.logger.log('Поднимаем каретку');
        this.carriageState = CarriageState.UP;
    }

    carriageDown(): void {
        this.logger.log('Опускаем каретку');
        this.carriageState = CarriageState.DOWN;
    }

    setColor(color: LineColor): void {
        this.color = color;
        this.logger.log(
            `Устанавливаем ${this.colorName(color)} цвет линии.`
        );
    }

    setPosition(position: Position): void {
        this.position = position;
        this.logger.log(
            `Устанавливаем позицию каретки в (${position.x}, ${position.y}).`
        );
    }
}

function drawTriangle(plt: Plotter, size: Distance): void {
    plt.setColor('Green');

    for (let i = 0; i < 3; ++i) {
        plt.carriageDown();
        plt.move(size);
        plt.carriageUp();
        plt.turn(120.0);
    }
}

const plotter = new Plotter(new LogToConsole());

drawTriangle(plotter, 100.0);