package comportamiento;

public class Main {
    public static void main(String[] args) {
        Curso curso = new Curso("Diseño de Patrones", 0);
        curso.agregarObservador(new AlumnoObservador("Tino"));
        curso.agregarObservador(new AlumnoObservador("Maria"));
        curso.agregarObservador(new CoordinadorObservador());
        curso.liberarCupo();
    }
}
