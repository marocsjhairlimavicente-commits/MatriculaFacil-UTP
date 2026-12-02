package creacional;

public class MatriculaBeca implements Matricula {
    @Override
    public double calcularCosto(double base) {
        return base * 0.5;
    }

    @Override
    public String getTipo() {
        return "BECA";
    }
}
