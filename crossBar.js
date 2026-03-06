class CrossBar{
    #x;
    #y;
    #width;
    #height;
    #speed;
    constructor(x,y,width,height,speed){
        this.#x = x;
        this.#y = y;
        this.#width = width;
        this.#height = height;
        this.#speed = speed;
    }
    get x() { return this.#x; }
    get y() { return this.#y; }
    get width() { return this.#width; }
    get height() { return this.#height; }
//VẼ THANH NGANG
    drawC(cct){
        cct.beginPath();
        cct.fillStyle = 'blue';
        cct.fillRect(this.#x, this.#y, this.#width, this.#height);
        cct.strokeStyle = 'black';
        cct.lineWidth = 0.5;
        cct.strokeRect(this.#x, this.#y, this.#width, this.#height);
        cct.closePath();
    }
//XỬ LÝ DI CHUYỂN
    moveLeft(){
        if (this.#x > 0){
            this.#x -= this.#speed;
        }
    }
    moveRight(canvasWidth){
        if (this.#x + this.#width < canvasWidth){
            this.#x += this.#speed;
        }
    }
}


