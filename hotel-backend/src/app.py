from flask import Flask
from flask_mysqldb import MySQL
from flask_cors import CORS
from routes.main import main as main_blueprint
from routes.booking import booking_bp as booking_blueprint

app = Flask(__name__)
CORS(app)

# Load configuration from config.py
app.config.from_pyfile('../config.py')

# Initialize MySQL
mysql = MySQL()
mysql.init_app(app)

# Register blueprints
app.register_blueprint(main_blueprint)
app.register_blueprint(booking_blueprint)

if __name__ == '__main__':
    app.run(debug=True)