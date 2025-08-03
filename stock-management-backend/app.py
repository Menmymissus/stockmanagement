from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

DATA_FILE = 'products.json'

# Utility: load/save data
def load_products():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, 'r') as f:
        return json.load(f)

def save_products(products):
    with open(DATA_FILE, 'w') as f:
        json.dump(products, f, indent=2)

# GET all products
@app.route('/api/products', methods=['GET'])
def get_products():
    products = load_products()
    return jsonify(products)

# POST new product
@app.route('/api/products', methods=['POST'])
def add_product():
    data = request.json
    products = load_products()

    new_product = {
        'id': len(products) + 1,
        'name': data['name'],
        'price': data['price'],
        'stock': data['stock'],
        'category': data['category']
    }

    products.append(new_product)
    save_products(products)

    return jsonify({'message': 'Product added', 'product': new_product}), 201

if __name__ == '__main__':
    app.run(debug=True)
