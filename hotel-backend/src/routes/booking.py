from flask import Blueprint, render_template, request, redirect, url_for, flash, jsonify, current_app
from services.booking_service import BookingService
from services.payment_service import PaymentService
from app import mysql

booking_bp = Blueprint('booking', __name__)

@booking_bp.route('/booking', methods=['GET', 'POST'])
def booking():
    if request.method == 'POST':
        arrival_date = request.form.get('arrival_date')
        departure_date = request.form.get('departure_date')
        room_type = request.form.get('room_type')
        booking_service = BookingService()
        total_cost = booking_service.calculate_total_cost(arrival_date, departure_date, room_type)

        payment_service = PaymentService()
        payment_success = payment_service.process_payment(request.form.get('payment_info'))

        if payment_success:
            flash('Booking successful!', 'success')
            return redirect(url_for('main.explore_rooms'))
        else:
            flash('Payment failed. Please try again.', 'danger')

    return render_template('booking.html')

@booking_bp.route('/api/book', methods=['POST'])
def api_book():
    data = request.json
    arrival_date = data.get('arrival_date')
    departure_date = data.get('departure_date')
    room_id = data.get('room_id')
    user_id = data.get('user_id', 1)  # Example user_id

    db = current_app.extensions['mysql'].connection
    booking_service = BookingService(db)

    # Example: get room price from DB (implement as needed)
    room_price = 100  # Replace with actual DB query

    total_cost = booking_service.calculate_total_cost(room_price, arrival_date, departure_date)
    available = booking_service.check_availability(room_id, arrival_date, departure_date)
    if not available:
        return jsonify({'success': False, 'message': 'Room not available'}), 400

    booking_service.create_booking(room_id, user_id, arrival_date, departure_date)
    return jsonify({'success': True, 'total_cost': total_cost})