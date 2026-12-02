class MatriculaRegular {
    calcularCosto(base) { return base; }
    getTipo() { return "REGULAR"; }
}

class MatriculaBeca {
    calcularCosto(base) { return base * 0.5; }
    getTipo() { return "BECA"; }
}

class MatriculaIntercambio {
    calcularCosto(base) { return 0; }
    getTipo() { return "INTERCAMBIO"; }
}

class FabricaMatricula {
    static crear(tipo) {
        switch (tipo.toLowerCase()) {
            case "regular": return new MatriculaRegular();
            case "beca": return new MatriculaBeca();
            case "intercambio": return new MatriculaIntercambio();
            default: throw new Error("Tipo no soportado: " + tipo);
        }
    }
}

let montoActual = 1000;

function ejecutarFactory() {
    const tipo = document.getElementById("tipoMatricula").value;
    const base = parseFloat(document.getElementById("montoBase").value) || 0;
    
    const matricula = FabricaMatricula.crear(tipo);
    montoActual = matricula.calcularCosto(base);

    document.getElementById("resFactory").innerText =
        `> Instancia creada: ${matricula.constructor.name}\n` +
        `> Tipo: ${matricula.getTipo()}\n` +
        `> Total a pagar: S/. ${montoActual.toFixed(2)}`;

    document.getElementById("montoTransferir").innerText = `S/. ${montoActual.toFixed(2)}`;
}

class BancoExterno {
    cobrar(monto) {
        return `[BANCO EXTERNO] Cobrando S/. ${monto.toFixed(2)} mediante método cobrar()`;
    }
}

class AdaptadorBanco {
    constructor(banco) {
        this.banco = banco;
    }
    procesarPago(monto) {
        return this.banco.cobrar(monto);
    }
}

function ejecutarAdapter() {
    const servicioPago = new AdaptadorBanco(new BancoExterno());
    const respuesta = servicioPago.procesarPago(montoActual);

    document.getElementById("resAdapter").innerText =
        `> Sistema invoca: procesarPago(${montoActual})\n` +
        `> Adaptador traduce llamada...\n` +
        `> ${respuesta}`;
}

class AlumnoObservador {
    constructor(nombre) {
        this.nombre = nombre;
    }
    actualizar(mensaje) {
        return `[ALUMNO ${this.nombre}] ${mensaje}`;
    }
}

class CoordinadorObservador {
    actualizar(mensaje) {
        return `[COORDINADOR] ${mensaje}`;
    }
}

class Curso {
    constructor(nombre, cupos) {
        this.nombre = nombre;
        this.cupos = cupos;
        this.observadores = [];
    }
    agregarObservador(o) {
        this.observadores.push(o);
    }
    liberarCupo() {
        this.cupos++;
        const msg = `Se liberó un cupo en ${this.nombre}. Cupos ahora: ${this.cupos}`;
        const logs = [`--- ${msg} ---`];
        for (const o of this.observadores) {
            logs.push(o.actualizar(msg));
        }
        return logs.join("\n");
    }
}

const cursoPatrones = new Curso("Diseño de Patrones", 0);

function ejecutarObserver() {
    cursoPatrones.observadores = [];
    if (document.getElementById("obsTino").checked) {
        cursoPatrones.agregarObservador(new AlumnoObservador("Tino"));
    }
    if (document.getElementById("obsMaria").checked) {
        cursoPatrones.agregarObservador(new AlumnoObservador("Maria"));
    }
    if (document.getElementById("obsCoord").checked) {
        cursoPatrones.agregarObservador(new CoordinadorObservador());
    }

    const salida = cursoPatrones.liberarCupo();
    document.getElementById("resObserver").innerText = salida;
}

function abrirModalJava() {
    document.getElementById("modalJava").style.display = "block";
}

function cerrarModalJava() {
    document.getElementById("modalJava").style.display = "none";
}

function mostrarTab(idTab, btn) {
    document.querySelectorAll(".code-viewer").forEach(el => el.style.display = "none");
    document.querySelectorAll(".tab-btn").forEach(el => el.classList.remove("active"));
    document.getElementById(idTab).style.display = "block";
    btn.classList.add("active");
}
