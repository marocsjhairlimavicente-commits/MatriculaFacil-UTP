package comportamiento;

import java.util.ArrayList;
import java.util.List;

public class Curso {
    private List<Observador> observadores = new ArrayList<>();
    private String nombre;
    private int cupos;

    public Curso(String nombre, int cupos) {
        this.nombre = nombre;
        this.cupos = cupos;
    }

    public void agregarObservador(Observador o) {
        observadores.add(o);
    }

    public void liberarCupo() {
        cupos++;
        String msg = "Se liberó un cupo en " + nombre + ". Cupos ahora: " + cupos;
        System.out.println("--- " + msg + " ---");
        for (Observador o : observadores) {
            o.actualizar(msg);
        }
    }
}
