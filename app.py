

from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_cors import CORS
import socket

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///cyberweb.db'
db = SQLAlchemy(app)
bcrypt = Bcrypt(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True)
    password = db.Column(db.String(200))

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    hashed = bcrypt.generate_password_hash(data['password']).decode('utf-8')
    user = User(username=data['username'], password=hashed)
    db.session.add(user)
    db.session.commit()
    return jsonify({'message': 'Registered'})

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    user = User.query.filter_by(username=data['username']).first()
    if user and bcrypt.check_password_hash(user.password, data['password']):
        return jsonify({'message': 'Login success'})
    return jsonify({'message': 'Invalid'}), 401

@app.route('/api/scan', methods=['POST'])
def scan():
    target = request.json['target']
    open_ports = []

    for port in range(20, 200):
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(0.3)
        if sock.connect_ex((target, port)) == 0:
            open_ports.append(port)
        sock.close()

    return jsonify({'ports': open_ports})

@app.route('/api/password-check', methods=['POST'])
def check():
    pwd = request.json['password']
    score = 0

    if len(pwd) > 8: score += 1
    if any(c.isdigit() for c in pwd): score += 1
    if any(c.isupper() for c in pwd): score += 1

    levels = ['Weak', 'Medium', 'Strong']
    return jsonify({'strength': levels[min(score,2)]})

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)
    




