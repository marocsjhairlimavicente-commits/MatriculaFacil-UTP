package estructural;

public class AdaptadorBanco implements ServicioPago {
    private BancoExterno banco;

    public AdaptadorBanco(BancoExterno banco) {
        this.banco = banco;
    }

    @Override
    public void procesarPago(double monto) {
        banco.cobrar(monto);
    }
}
