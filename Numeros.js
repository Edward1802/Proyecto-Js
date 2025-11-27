class Numeros {

    asignarDatos(a, b, c) {
        this.num1 = a;
        this.num2 = b;
        this.num3 = c;
    }

    buscarNumMayor() {
        let mayor = this.num1;

        if (this.num2 > mayor) {
            mayor = this.num2;
        }
        if (this.num3 > mayor) {
            mayor = this.num3;
        }

        return mayor;
    }
}