# Hotel Backend Project

## Overview
This project is a backend application for a hotel booking system built using Python and Flask. It allows users to explore signature rooms, make bookings, and process payments.

## Project Structure
```
hotel-backend
├── src
│   ├── app.py
│   ├── routes
│   │   ├── main.py
│   │   └── booking.py
│   ├── models
│   │   └── room.py
│   ├── services
│   │   ├── booking_service.py
│   │   └── payment_service.py
│   ├── templates
│   │   ├── explore_rooms.html
│   │   └── booking.html
│   └── utils
│       └── cost_calculator.py
├── requirements.txt
├── config.py
└── README.md
```

## Setup Instructions
1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd hotel-backend
   ```

2. **Install dependencies**:
   Make sure you have Python and pip installed. Then run:
   ```
   pip install -r requirements.txt
   ```

3. **Configure the application**:
   Update the `config.py` file with your database connection details.

4. **Run the application**:
   Start the Flask application by running:
   ```
   python src/app.py
   ```

5. **Access the application**:
   Open your web browser and go to `http://localhost:5000` to explore the signature rooms and make bookings.

## Features
- Explore signature rooms with a user-friendly interface.
- Booking page with calendar selection for arrival and departure dates.
- Total cost calculation based on selected dates.
- Payment processing for confirmed bookings.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.