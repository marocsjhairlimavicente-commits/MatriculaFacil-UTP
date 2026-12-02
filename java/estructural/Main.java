package estructural;

public class Main {
    public static void main(String[] args) {
        ServicioPago pago = new AdaptadorBanco(new BancoExterno());
        pago.procesarPago(1000);
    }
}
