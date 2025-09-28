class BookingService:
    def __init__(self, db_connection):
        self.db_connection = db_connection

    def check_availability(self, room_id, start_date, end_date):
        cursor = self.db_connection.cursor()
        query = """
        SELECT COUNT(*) FROM bookings 
        WHERE room_id = %s AND (
            (start_date <= %s AND end_date >= %s) OR 
            (start_date <= %s AND end_date >= %s) OR 
            (start_date >= %s AND end_date <= %s)
        )
        """
        cursor.execute(query, (room_id, end_date, start_date, start_date, end_date, start_date, end_date))
        result = cursor.fetchone()
        cursor.close()
        return result[0] == 0

    def calculate_total_cost(self, room_price, start_date, end_date):
        from datetime import datetime
        start = datetime.strptime(start_date, '%Y-%m-%d')
        end = datetime.strptime(end_date, '%Y-%m-%d')
        number_of_nights = (end - start).days
        return room_price * number_of_nights if number_of_nights > 0 else 0

    def create_booking(self, room_id, user_id, start_date, end_date):
        cursor = self.db_connection.cursor()
        query = """
        INSERT INTO bookings (room_id, user_id, start_date, end_date) 
        VALUES (%s, %s, %s, %s)
        """
        cursor.execute(query, (room_id, user_id, start_date, end_date))
        self.db_connection.commit()
        cursor.close()