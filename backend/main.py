# from flask import Flask, jsonify, request
# from flask_cors import CORS
# from Sales_Analysis import analyze_sales
# import os

# app = Flask(__name__)
# CORS(app)

# @app.route('/analyze')
# def analyze():
#     result = analyze_sales()
#     result["images"] = [
#         request.host_url + "static/revenue_plot.png",
#         request.host_url + "static/growth_plot.png"
#     ]
#     return jsonify(result)

# if __name__ == '__main__':
#     os.makedirs("static", exist_ok=True)
#     app.run(debug=True, port=5000)


# combined_api.py
import os
import traceback
from flask import Flask, jsonify, request
from flask_cors import CORS

# Ensure static folder is served
app = Flask(__name__, static_folder='static')
CORS(app)

# Try to import analysis functions and give helpful error if missing
try:
    from Sales_Analysis import analyze_sales
except Exception as e:
    analyze_sales = None
    sales_import_error = traceback.format_exc()

try:
    from stock_replinishment_Analysis import analyze_stock
except Exception as e:
    analyze_stock = None
    stock_import_error = traceback.format_exc()


@app.route('/analyze')
def analyze():
    """Sales analysis endpoint (same behaviour as your original)."""
    if analyze_sales is None:
        return jsonify({
            "error": "Sales analysis module not available.",
            "traceback": sales_import_error
        }), 500

    try:
        result = analyze_sales() or {}
    except Exception as e:
        return jsonify({"error": "Exception while running analyze_sales", "traceback": traceback.format_exc()}), 500

    # Attach image URLs (if they exist)
    base = request.host_url  # e.g., http://127.0.0.1:5000/
    result["images"] = [
        base + "static/revenue_plot.png",
        base + "static/growth_plot.png"
    ]
    return jsonify(result)


@app.route('/stock-analysis')
def stock_analysis():
    """Stock replenishment analysis endpoint."""
    if analyze_stock is None:
        return jsonify({
            "error": "Stock analysis module not available.",
            "traceback": stock_import_error
        }), 500

    try:
        result = analyze_stock() or {}
    except Exception as e:
        return jsonify({"error": "Exception while running analyze_stock", "traceback": traceback.format_exc()}), 500

    if "error" in result:
        # propagate the error message returned by the analysis function
        return jsonify(result), 400

    base = request.host_url
    result["images"] = [
        base + "static/stock_level_plot.png",
        base + "static/quantity_plot.png",
        base + "static/replenishment_plot.png"
    ]
    return jsonify(result)


if __name__ == '__main__':
    # Ensure static directory exists (so analysis functions can save plots)
    os.makedirs("static", exist_ok=True)

    host = "0.0.0.0"
    port = 5000
    print(f"Starting combined_api on http://127.0.0.1:{port}/")
    print("Available endpoints:")
    print(" - /analyze         -> Sales analysis (revenue_plot.png, growth_plot.png)")
    print(" - /stock-analysis  -> Stock analysis (stock_level_plot.png, quantity_plot.png, replenishment_plot.png)")

    app.run(debug=True, host=host, port=port)
