package creacional;

public class MatriculaRegular implements Matricula {
    @Override
    public double calcularCosto(double base) {
        return base;
    }

    @Override
    public String getTipo() {
        return "REGULAR";
    }
}
