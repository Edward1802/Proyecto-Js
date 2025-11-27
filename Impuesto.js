class Impuesto {
    setSalario(salarioBruto) {
        this.salarioBruto = salarioBruto;
    }

    calcularDescuentos() {
        const seguroEducativo = this.salarioBruto * 0.0125; // 1.25%
        const seguroSocial = this.salarioBruto * 0.0975;    // 9.75%
        const totalDescuentos = seguroEducativo + seguroSocial;
        const salarioNeto = this.salarioBruto - totalDescuentos;

        return {
            bruto: this.salarioBruto,
            educativo: seguroEducativo,
            social: seguroSocial,
            totalDescuentos: totalDescuentos,
            neto: salarioNeto
        };
    }
}

