class Punto {
    setPuntos(x1, y1, x2, y2) {
        this.x1 = x1;
        this.y1 = y1;
        this.x2 = x2;
        this.y2 = y2;
    }

    calDistancia() {
        let dx = this.x2 - this.x1;
        let dy = this.y2 - this.y1;
        return Math.sqrt(dx * dx + dy * dy);
    }
}

