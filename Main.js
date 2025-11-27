class Main {
    constructor() {
        this.num = new Numeros();
        document.addEventListener('DOMContentLoaded', () => {
            const btn = document.getElementById("btnBuscar");
            if (btn) {
                btn.addEventListener('click', () => {
                    this.buscarMayor();
                });
            }

            const btnD = document.getElementById("btnDistancia");
            if (btnD) {
                btnD.addEventListener('click', () => {
                    this.calcularDistanciaPuntos();
                });
            }

            const btnI = document.getElementById("btnCalcularImpuestos");
            if (btnI) {
                btnI.addEventListener('click', () => {
                    this.calcularImpuestos();
                });
            }
        });
    }

    buscarMayor(){
        const numero1 = parseFloat(document.getElementById("num1").value);
        const numero2 = parseFloat(document.getElementById("num2").value);
        const numero3 = parseFloat(document.getElementById("num3").value);

        if (isNaN(numero1) || isNaN(numero2) || isNaN(numero3) || numero1 <= 0 || numero2 <= 0 || numero3 <= 0) {
            this.mostrarDatos("Error: Ingrese valores positivos válidos.");
            return;
        }

        this.num.asignarDatos(numero1, numero2, numero3);
        const mayor = this.num.buscarNumMayor();
        this.mostrarDatos(mayor);
    }

    calcularDistanciaPuntos(){
        const x1 = parseFloat(document.getElementById("x1").value);
        const y1 = parseFloat(document.getElementById("y1").value);
        const x2 = parseFloat(document.getElementById("x2").value);
        const y2 = parseFloat(document.getElementById("y2").value);

        if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
            const out = document.getElementById('resultadoDist');
            if (out) out.textContent = 'Error: ingrese las coordenadas válidas.';
            return;
        }

        const p = new Punto();
        p.setPuntos(x1, y1, x2, y2);
        const d = p.calDistancia();
        const out = document.getElementById('resultadoDist');
        if (out) out.textContent = 'La distancia entre los puntos es: ' + d.toFixed(3);
    }

    calcularImpuestos(){
        const salarioBruto = parseFloat(document.getElementById('salarioBruto').value);
        const outDiv = document.getElementById('resultadoImpuestos');
        if (isNaN(salarioBruto) || salarioBruto <= 0) {
            alert('Por favor, ingrese un salario válido');
            if (outDiv) outDiv.style.display = 'none';
            return;
        }

        const imp = new Impuesto();
        imp.setSalario(salarioBruto);
        const res = imp.calcularDescuentos();

        document.getElementById('bruto').textContent = res.bruto.toFixed(2);
        document.getElementById('educativo').textContent = res.educativo.toFixed(2);
        document.getElementById('social').textContent = res.social.toFixed(2);
        document.getElementById('totalDescuentos').textContent = res.totalDescuentos.toFixed(2);
        document.getElementById('neto').textContent = res.neto.toFixed(2);

        if (outDiv) outDiv.style.display = 'block';
    }

    mostrarDatos(mayor){
        const datos = document.getElementById("resultado");
        if (!datos) return;
        if (typeof mayor === 'string') {
            datos.textContent = mayor; // mensaje de error
            return;
        }
        datos.textContent = "El numero mayor es: " + mayor;

    }
}
new Main();
