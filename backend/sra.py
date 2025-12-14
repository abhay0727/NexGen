# from flask import Flask, jsonify, request
# from flask_cors import CORS
# from stock_replinishment_Analysis import analyze_stock   # corrected
# import os

# app = Flask(__name__)
# CORS(app)

# @app.route('/stock-analysis')
# def stock_analysis():
#     result = analyze_stock()

#     if "error" in result:
#         return jsonify(result), 400

#     result["images"] = [
#         request.host_url + "static/stock_level_plot.png",
#         request.host_url + "static/quantity_plot.png",
#         request.host_url + "static/replenishment_plot.png"
#     ]

#     return jsonify(result)

# if __name__ == '__main__':
#     os.makedirs("static", exist_ok=True)
#     app.run(debug=True, port=5000)



import os, traceback
from flask import Flask, jsonify, request
from flask_cors import CORS

# create app and ensure static is served
app = Flask(__name__, static_folder='static')
CORS(app)

# Attempt imports; capture tracebacks if missing
sales_import_error = stock_import_error = None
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
    if analyze_sales is None:
        return jsonify({
            "error": "Sales analysis module not available.",
            "traceback": sales_import_error
        }), 500

    try:
        res = analyze_sales() or {}
    except Exception:
        return jsonify({"error": "Exception while running analyze_sales", "traceback": traceback.format_exc()}), 500

    # attach images (if your analyze_sales writes them to static/)
    base = request.host_url.rstrip('/') + '/'
    res["images"] = [
        base + "static/revenue_plot.png",
        base + "static/growth_plot.png"
    ]
    return jsonify(res)


@app.route('/stock-analysis')
def stock_analysis():
    if analyze_stock is None:
        return jsonify({
            "error": "Stock analysis module not available.",
            "traceback": stock_import_error
        }), 500

    try:
        res = analyze_stock() or {}
    except Exception:
        return jsonify({"error": "Exception while running analyze_stock", "traceback": traceback.format_exc()}), 500

    if "error" in res:
        return jsonify(res), 400

    base = request.host_url.rstrip('/') + '/'
    res["images"] = [
        base + "static/stock_level_plot.png",
        base + "static/quantity_plot.png",
        base + "static/replenishment_plot.png"
    ]
    return jsonify(res)


if __name__ == '__main__':
    os.makedirs("static", exist_ok=True)
    host = "127.0.0.1"
    port = 5000
    print("Starting sra.py on http://{}:{}/".format(host, port))
    print("Endpoints: /analyze   and   /stock-analysis")
    app.run(debug=True, host=host, port=port)



# from flask import Flask, jsonify, request
# from flask_cors import CORS
# from stock_replinishment_Analysis import analyze_stock
# from Sales_Analysis import analyze_sales   # optional if using both
# import os, traceback

# app = Flask(__name__, static_folder='static')
# CORS(app)

# @app.route('/stock-analysis')
# def stock_analysis():
#     res = analyze_stock()
#     if "error" in res:
#         return jsonify(res), 400

#     base = request.host_url.rstrip('/') + '/'
#     res["images"] = [
#         base + "static/stock_level_plot.png",
#         base + "static/quantity_plot.png",
#         base + "static/replenishment_plot.png"
#     ]
#     return jsonify(res)

# @app.route('/analyze')
# def analyze():
#     res = analyze_sales()
#     if "error" in res:
#         return jsonify(res), 400
#     base = request.host_url.rstrip('/') + '/'
#     res["images"] = [
#         base + "static/revenue_plot.png",
#         base + "static/growth_plot.png"
#     ]
#     return jsonify(res)

# if __name__ == '__main__':
#     os.makedirs("static", exist_ok=True)
#     app.run(debug=True, host="127.0.0.1", port=5000)
