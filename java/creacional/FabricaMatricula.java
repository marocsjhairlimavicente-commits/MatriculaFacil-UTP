package creacional;

public class FabricaMatricula {
    public static Matricula crear(String tipo) {
        switch (tipo.toLowerCase()) {
            case "regular":
                return new MatriculaRegular();
            case "beca":
                return new MatriculaBeca();
            case "intercambio":
                return new MatriculaIntercambio();
            default:
                throw new IllegalArgumentException("Tipo no soportado: " + tipo);
        }
    }
}
