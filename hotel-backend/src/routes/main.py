from flask import Blueprint, render_template

main = Blueprint('main', __name__)

@main.route('/')
def explore_rooms():
    return render_template('explore_rooms.html')