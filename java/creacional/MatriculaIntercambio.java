package creacional;

public class MatriculaIntercambio implements Matricula {
    @Override
    public double calcularCosto(double base) {
        return 0;
    }

    @Override
    public String getTipo() {
        return "INTERCAMBIO";
    }
}
