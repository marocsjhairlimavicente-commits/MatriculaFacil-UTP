package comportamiento;

public class AlumnoObservador implements Observador {
    private String nombre;

    public AlumnoObservador(String nombre) {
        this.nombre = nombre;
    }

    @Override
    public void actualizar(String mensaje) {
        System.out.println("[ALUMNO " + nombre + "] " + mensaje);
    }
}
