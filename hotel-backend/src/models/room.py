class Room:
    def __init__(self, room_type, price, availability):
        self.room_type = room_type
        self.price = price
        self.availability = availability

    def is_available(self):
        return self.availability

    def book_room(self):
        if self.is_available():
            self.availability = False
            return True
        return False

    def release_room(self):
        self.availability = True

    def get_price(self):
        return self.price

    def __repr__(self):
        return f"Room(type={self.room_type}, price={self.price}, available={self.availability})"