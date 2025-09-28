class PaymentService:
    def __init__(self, payment_gateway):
        self.payment_gateway = payment_gateway

    def process_payment(self, amount, payment_info):
        # Here you would integrate with a payment gateway API
        # For example, using Stripe or PayPal
        response = self.payment_gateway.charge(amount, payment_info)
        return response

    def validate_payment_info(self, payment_info):
        # Validate payment information (e.g., card number, expiration date)
        if not payment_info.get('card_number') or not payment_info.get('expiration_date'):
            return False
        # Additional validation logic can be added here
        return True