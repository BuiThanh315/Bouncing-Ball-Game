class Ball {
    #x;
    #y;
    #radius;
    #speed;
    constructor(x, y, radius, speed) {
        this.#x = x;
        this.#y = y;
        this.#radius = radius;
        this.#speed = speed;

        let angle = (Math.random() * Math.PI / 1.5) + (Math.PI * 1.15);
        this.dx = Math.cos(angle) * speed;
        this.dy = Math.sin(angle) * speed;
    }
//VẼ QUẢ BÓNG
    drawB(bct){
        bct.beginPath();
        bct.arc(this.#x,this.#y,this.#radius,0,2*Math.PI);
        bct.fillStyle = 'red';
        bct.fill();
        bct.strokeStyle = 'black';
        bct.lineWidth = 0.5;
        bct.stroke();
        bct.closePath();
    }
//DI CHUYỂN VÀ VA CHẠM
    moveBall(canvasWidth, canvasHeight, crossbar){
        this.#x += this.dx;
        this.#y += this.dy;
        //Va chạm tường trái/phải
        if (this.#x + this.#radius > canvasWidth || this.#x - this.#radius < 0) {
            this.dx = -this.dx;
        }
        if (this.#y + this.#radius > crossbar.y &&
            this.#y - this.#radius < crossbar.y + crossbar.height &&
            this.#x > crossbar.x &&
            this.#x < crossbar.x + crossbar.width){
            this.dy = -this.dy;
        }
        // Va chạm tường trên
        if (this.#y - this.#radius < 0) {
            this.dy = -this.dy;
        }
        //Va chạm tường bên dưới
        if (this.#y + this.#radius > canvasHeight){
            return true;
        }
        return false;
        //Va chạm với thanh ngang

    }
}
