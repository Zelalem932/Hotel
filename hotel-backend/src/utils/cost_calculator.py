def calculate_total_cost(room_price, arrival_date, departure_date):
    if arrival_date >= departure_date:
        raise ValueError("Arrival date must be before departure date.")
    
    number_of_nights = (departure_date - arrival_date).days
    total_cost = room_price * number_of_nights
    return total_cost

def apply_discount(total_cost, discount_percentage):
    if discount_percentage < 0 or discount_percentage > 100:
        raise ValueError("Discount percentage must be between 0 and 100.")
    
    discount_amount = (discount_percentage / 100) * total_cost
    final_cost = total_cost - discount_amount
    return final_cost