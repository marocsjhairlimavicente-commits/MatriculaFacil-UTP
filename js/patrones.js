const estudiantesUTP = {
    "u23215970": {
        codigo: "u23215970",
        nombre: "Lima Vicente Marcos Jhair",
        modalidad: "regular"
    },
    "u23259701": {
        codigo: "u23259701",
        nombre: "Aaron Jose Miranda Lucana",
        modalidad: "beca"
    },
    "u24203465": {
        codigo: "U24203465",
        nombre: "Saldaña Panduro César Augusto",
        modalidad: "regular"
    },
    "u24223768": {
        codigo: "U24223768",
        nombre: "Medina Levano Franchesco Alonso",
        modalidad: "intercambio"
    }
};

const catalogoCursos = [
    {
        id: "SI49",
        nombre: "Diseño de Patrones",
        docente: "Mg. Pedro Jesús Alberto Gómez Lozano",
        horario: "Jueves 19:00 - 22:00",
        creditos: 4,
        cupos: 2
    },
    {
        id: "SI52",
        nombre: "Sistemas Operativos",
        docente: "Ing. Carlos Mendoza Ríos",
        horario: "Martes 18:30 - 21:30",
        creditos: 4,
        cupos: 5
    },
    {
        id: "SI60",
        nombre: "Teoría General de Sistemas",
        docente: "Mg. Pedro Jesús Alberto Gómez Lozano",
        horario: "Sábado 08:00 - 11:00",
        creditos: 3,
        cupos: 4
    },
    {
        id: "SI64",
        nombre: "Base de Datos Avanzada",
        docente: "Ing. Laura Paredes Salazar",
        horario: "Viernes 19:00 - 22:00",
        creditos: 4,
        cupos: 3
    }
];

let estudianteActivo = null;
let cursosSeleccionados = [];
let montoActual = 1000;

function autocompletarCodigo(cod) {
    document.getElementById("codigoInput").value = cod;
    iniciarSesion();
}

function iniciarSesion() {
    const entrada = document.getElementById("codigoInput").value.trim().toLowerCase();
    const alumno = estudiantesUTP[entrada];

    if (!alumno) {
        document.getElementById("mensajeLogin").innerText = "Error: Código no registrado en el grupo UTP.";
        document.getElementById("mensajeLogin").style.color = "#E30613";
        return;
    }

    estudianteActivo = alumno;
    cursosSeleccionados = [];

    document.getElementById("navUsuario").innerText = `${alumno.nombre} (${alumno.codigo})`;
    document.getElementById("perfilNombre").innerText = alumno.nombre;
    document.getElementById("perfilCodigo").innerText = alumno.codigo;
    document.getElementById("perfilModalidad").innerText = alumno.modalidad.toUpperCase();
    document.getElementById("perfilCursosCount").innerText = "0";

    document.getElementById("tipoMatricula").value = alumno.modalidad;
    document.getElementById("lblObsActivo").innerText = `AlumnoObservador: ${alumno.nombre}`;

    document.getElementById("mensajeLogin").innerText = `Sesión iniciada correctamente como ${alumno.nombre}.`;
    document.getElementById("mensajeLogin").style.color = "#10b981";
    document.getElementById("btnCerrarSesion").style.display = "inline-block";
    document.getElementById("bloqueoCursos").style.display = "none";

    renderizarCursos();
}

function cerrarSesion() {
    estudianteActivo = null;
    cursosSeleccionados = [];
    document.getElementById("codigoInput").value = "";
    document.getElementById("navUsuario").innerText = "Sin sesión activa";
    document.getElementById("perfilNombre").innerText = "No identificado";
    document.getElementById("perfilCodigo").innerText = "---";
    document.getElementById("perfilModalidad").innerText = "---";
    document.getElementById("perfilCursosCount").innerText = "0";
    document.getElementById("lblObsActivo").innerText = "Alumno en sesión (Esperando login)";
    document.getElementById("mensajeLogin").innerText = "Sesión cerrada.";
    document.getElementById("mensajeLogin").style.color = "#374151";
    document.getElementById("btnCerrarSesion").style.display = "none";
    document.getElementById("bloqueoCursos").style.display = "block";
    renderizarCursos();
}

function renderizarCursos() {
    const contenedor = document.getElementById("listaCursos");
    contenedor.innerHTML = "";

    catalogoCursos.forEach(curso => {
        const estaSeleccionado = cursosSeleccionados.includes(curso.id);
        const card = document.createElement("div");
        card.className = `course-item ${estaSeleccionado ? "selected" : ""}`;

        card.innerHTML = `
            <div class="course-header">
                <span class="course-code">${curso.id}</span>
                <span class="course-credits">${curso.creditos} Créditos</span>
            </div>
            <h4>${curso.nombre}</h4>
            <p class="course-meta"><strong>Docente:</strong> ${curso.docente}</p>
            <p class="course-meta"><strong>Horario:</strong> ${curso.horario}</p>
            <p class="course-meta"><strong>Vacantes libres:</strong> ${curso.cupos}</p>
            <button class="btn-select-course" ${!estudianteActivo ? "disabled" : ""} onclick="toggleCurso('${curso.id}')">
                ${estaSeleccionado ? "Quitar Curso" : "Seleccionar Curso"}
            </button>
        `;
        contenedor.appendChild(card);
    });
}

function toggleCurso(idCurso) {
    if (!estudianteActivo) return;

    if (cursosSeleccionados.includes(idCurso)) {
        cursosSeleccionados = cursosSeleccionados.filter(id => id !== idCurso);
    } else {
        cursosSeleccionados.push(idCurso);
    }

    document.getElementById("perfilCursosCount").innerText = `${cursosSeleccionados.length} curso(s)`;

    let totalCreditos = 0;
    cursosSeleccionados.forEach(id => {
        const c = catalogoCursos.find(item => item.id === id);
        if (c) totalCreditos += c.creditos;
    });

    const nuevoBase = totalCreditos > 0 ? totalCreditos * 100 : 1000;
    document.getElementById("montoBase").value = nuevoBase;

    renderizarCursos();
    ejecutarFactory();
}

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

function ejecutarFactory() {
    const tipo = document.getElementById("tipoMatricula").value;
    const base = parseFloat(document.getElementById("montoBase").value) || 0;
    
    const matricula = FabricaMatricula.crear(tipo);
    montoActual = matricula.calcularCosto(base);

    const alumnoTexto = estudianteActivo ? `${estudianteActivo.nombre} (${estudianteActivo.codigo})` : "Invitado";

    document.getElementById("resFactory").innerText =
        `> Alumno: ${alumnoTexto}\n` +
        `> Instancia creada: ${matricula.constructor.name}\n` +
        `> Modalidad: ${matricula.getTipo()}\n` +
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
    const alumnoTexto = estudianteActivo ? `${estudianteActivo.nombre} (${estudianteActivo.codigo})` : "Alumno UTP";

    document.getElementById("resAdapter").innerText =
        `> Orden de pago para: ${alumnoTexto}\n` +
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
    if (document.getElementById("obsActivo").checked) {
        const nombreObs = estudianteActivo ? estudianteActivo.nombre : "Tino";
        cursoPatrones.agregarObservador(new AlumnoObservador(nombreObs));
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
renderizarCursos();
