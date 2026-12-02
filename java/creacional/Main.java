package creacional;

public class Main {
    public static void main(String[] args) {
        Matricula m1 = FabricaMatricula.crear("regular");
        System.out.println(m1.getTipo() + " paga: " + m1.calcularCosto(1000));

        Matricula m2 = FabricaMatricula.crear("beca");
        System.out.println(m2.getTipo() + " paga: " + m2.calcularCosto(1000));

        Matricula m3 = FabricaMatricula.crear("intercambio");
        System.out.println(m3.getTipo() + " paga: " + m3.calcularCosto(1000));
    }
}
