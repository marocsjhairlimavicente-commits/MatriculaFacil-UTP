package comportamiento;

public class CoordinadorObservador implements Observador {
    @Override
    public void actualizar(String mensaje) {
        System.out.println("[COORDINADOR] " + mensaje);
    }
}
