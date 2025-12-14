from flask import Flask, jsonify
from flask_cors import CORS
from stock_replinishment_Analysis import analyze_stock


app = Flask(__name__)
CORS(app)

@app.route('/stock-analysis')
def stock_analysis():
    result = analyze_stock()
    return jsonify(result)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)