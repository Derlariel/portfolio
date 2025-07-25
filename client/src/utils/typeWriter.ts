export default class TypeWriter {
    private text: string;
    private index: number;
    private speed: number;
    private element: HTMLElement;
    private onFinish?: () => void;
    
    constructor(element: HTMLElement, text: string, speed: number = 100 , onFinish?: () => void) {
        this.element = element;
        this.text = text;
        this.index = 0;
        this.speed = speed;
        this.element.innerText = '';
        this.onFinish = onFinish;
        this.type();
    }
    
    private type() {
        if (this.index < this.text.length) {
        this.element.innerHTML += this.text.charAt(this.index);
        this.index++;
        setTimeout(() => this.type(), this.speed);
        }else {
            this.onFinish?.();
        }
    }
}