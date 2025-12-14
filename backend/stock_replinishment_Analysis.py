# import os
# import pandas as pd
# import matplotlib.pyplot as plt

# def analyze_stock():
#     """Performs stock replenishment summary and saves analysis plots."""

#     # Ensure static folder exists
#     os.makedirs("static", exist_ok=True)

#     # Load dataset
#     try:
#         data = pd.read_csv("cleaned_sales_data.csv")
#     except FileNotFoundError:
#         return {"error": "CSV file not found."}

#     if data.empty:
#         return {"error": "CSV file is empty."}

#     # Ensure date column is datetime
#     if 'date_of_purchase' not in data.columns:
#         return {"error": "'date_of_purchase' column not found."}

#     data['date_of_purchase'] = pd.to_datetime(data['date_of_purchase'], errors='coerce')
#     data = data.dropna(subset=['date_of_purchase'])

#     data['month'] = data['date_of_purchase'].dt.to_period('M')

#     # --- Chart 1: Average Stock Level by Month ---
#     if 'stock_level' not in data.columns:
#         return {"error": "'stock_level' column not found."}

#     monthly_stock = data.groupby('month')['stock_level'].mean().reset_index()
#     plt.figure(figsize=(8, 5))
#     plt.plot(
#         monthly_stock['month'].astype(str),
#         monthly_stock['stock_level'],
#         marker='o',
#         color='green',
#         linewidth=2
#     )
#     plt.title('Average Stock Level by Month')
#     plt.xlabel('Month')
#     plt.ylabel('Average Stock Level')
#     plt.xticks(rotation=45)
#     plt.tight_layout()
#     stock_plot_path = "static/stock_level_plot.png"
#     plt.savefig(stock_plot_path)
#     plt.close()

#     # --- Chart 2: Total Quantity Sold by Month ---
#     if 'quantity' not in data.columns:
#         return {"error": "'quantity' column not found."}

#     monthly_quantity = data.groupby('month')['quantity'].sum().reset_index()
#     plt.figure(figsize=(8, 5))
#     plt.bar(
#         monthly_quantity['month'].astype(str),
#         monthly_quantity['quantity'],
#         color='orange'
#     )
#     plt.title('Monthly Quantity Sold')
#     plt.xlabel('Month')
#     plt.ylabel('Quantity Sold')
#     plt.xticks(rotation=45)
#     plt.tight_layout()
#     quantity_plot_path = "static/quantity_plot.png"
#     plt.savefig(quantity_plot_path)
#     plt.close()

#     # --- Chart 3: Replenishment Need per Product ---
#     if 'product_id' not in data.columns:
#         return {"error": "'product_id' column not found."}

#     replenishment_data = data.groupby('product_id').agg({
#         'stock_level': 'mean',
#         'quantity': 'sum'
#     }).reset_index()
#     replenishment_data['replenishment_need'] = replenishment_data['quantity'] - replenishment_data['stock_level']
#     top_replenishment = replenishment_data.sort_values('replenishment_need', ascending=False).head(10)

#     plt.figure(figsize=(8, 5))
#     plt.barh(
#         top_replenishment['product_id'].astype(str),
#         top_replenishment['replenishment_need'],
#         color='red'
#     )
#     plt.title('Top 10 Products Needing Replenishment')
#     plt.xlabel('Replenishment Need')
#     plt.ylabel('Product ID')
#     plt.tight_layout()
#     replenishment_plot_path = "static/replenishment_plot.png"
#     plt.savefig(replenishment_plot_path)
#     plt.close()

#     # --- Return Summary Data ---
#     total_products = data['product_id'].nunique()
#     avg_stock = round(data['stock_level'].mean(), 2)
#     total_quantity = int(data['quantity'].sum())

#     # Make full URLs for Flask static folder
#     base_url = "http://localhost:5001/static/"
#     images = [
#         base_url + "stock_level_plot.png",
#         base_url + "quantity_plot.png",
#         base_url + "replenishment_plot.png"
#     ]

#     return {
#         "total_products": total_products,
#         "average_stock": avg_stock,
#         "total_quantity": total_quantity,
#         "images": images
#     }

# # For standalone testing
# if __name__ == "__main__":
#     result = analyze_stock()
#     print(result)

# import os
# import pandas as pd
# import matplotlib.pyplot as plt
# import traceback

# def analyze_stock():
#     """DEBUG version that ALWAYS returns the real error message."""

#     try:
#         print("🔍 Debug: analyze_stock() started")

#         # Paths
#         base_dir = os.path.dirname(os.path.abspath(__file__))
#         csv_path = os.path.join(base_dir, "cleaned_sales_data.csv")
#         static_dir = os.path.join(base_dir, "static")
#         os.makedirs(static_dir, exist_ok=True)

#         print(f"📁 Debug: CSV Path = {csv_path}")
#         print(f"📁 Debug: Static Path = {static_dir}")

#         # Ensure CSV exists
#         if not os.path.exists(csv_path):
#             return {"error": f"CSV not found at: {csv_path}"}

#         # Load CSV
#         data = pd.read_csv(csv_path)
#         print("📄 Debug: CSV Loaded. Columns =", data.columns.tolist())

#         if data.empty:
#             return {"error": "CSV file is empty."}

#         # Required columns check
#         required = ["date_of_purchase", "stock_level", "quantity", "product_id"]
#         missing = [col for col in required if col not in data.columns]
#         if missing:
#             return {"error": f"Missing columns: {missing}"}

#         # Process date
#         data["date_of_purchase"] = pd.to_datetime(data["date_of_purchase"], errors="coerce")
#         data = data.dropna(subset=["date_of_purchase"])
#         data["month"] = data["date_of_purchase"].dt.to_period("M")

#         print("⏳ Debug: Processed date and month successfully.")

#         # ------------------ Plot 1 ------------------
#         monthly_stock = data.groupby("month")["stock_level"].mean().reset_index()
#         plot1_path = os.path.join(static_dir, "stock_level_plot.png")

#         plt.figure(figsize=(8,5))
#         plt.plot(monthly_stock["month"].astype(str), monthly_stock["stock_level"], marker="o", color="green")
#         plt.title("Average Stock Level by Month")
#         plt.tight_layout()
#         plt.savefig(plot1_path)
#         plt.close()

#         print(f"📊 Debug: Saved plot1 → {plot1_path}")

#         # ------------------ Plot 2 ------------------
#         monthly_quantity = data.groupby("month")["quantity"].sum().reset_index()
#         plot2_path = os.path.join(static_dir, "quantity_plot.png")

#         plt.figure(figsize=(8,5))
#         plt.bar(monthly_quantity["month"].astype(str), monthly_quantity["quantity"], color="orange")
#         plt.title("Monthly Quantity Sold")
#         plt.tight_layout()
#         plt.savefig(plot2_path)
#         plt.close()

#         print(f"📊 Debug: Saved plot2 → {plot2_path}")

#         # ------------------ Plot 3 ------------------
#         replenishment = data.groupby("product_id").agg({
#             "stock_level": "mean",
#             "quantity": "sum"
#         }).reset_index()

#         replenishment["replenishment_need"] = (
#             replenishment["quantity"] - replenishment["stock_level"]
#         )

#         top10 = replenishment.sort_values("replenishment_need", ascending=False).head(10)

#         plot3_path = os.path.join(static_dir, "replenishment_plot.png")

#         plt.figure(figsize=(8,5))
#         plt.barh(top10["product_id"].astype(str), top10["replenishment_need"], color="red")
#         plt.title("Top 10 Products Needing Replenishment")
#         plt.tight_layout()
#         plt.savefig(plot3_path)
#         plt.close()

#         print(f"📊 Debug: Saved plot3 → {plot3_path}")

#         # Return summary
#         return {
#             "total_products": int(data["product_id"].nunique()),
#             "average_stock": round(float(data["stock_level"].mean()), 2),
#             "total_quantity": int(data["quantity"].sum())
#         }

#     except Exception as e:
#         print("❌ ERROR inside analyze_stock():", e)
#         print(traceback.format_exc())
#         return {"error": str(e), "traceback": traceback.format_exc()}

# stock_replinishment_Analysis.py
import os
import pandas as pd
import matplotlib
# Use Agg backend for servers without a display
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import traceback

def analyze_stock():
    """Robust version that saves plots to absolute paths and returns helpful errors."""

    try:
        # base_dir = directory where this file lives (so paths are reliable)
        base_dir = os.path.dirname(os.path.abspath(__file__))

        # ensure static dir (absolute)
        static_dir = os.path.join(base_dir, "static")
        os.makedirs(static_dir, exist_ok=True)

        # CSV path relative to module
        csv_path = os.path.join(base_dir, "cleaned_sales_data.csv")
        if not os.path.exists(csv_path):
            return {"error": f"CSV file not found at {csv_path}"}

        # Read CSV
        data = pd.read_csv(csv_path)
        if data.empty:
            return {"error": "CSV file is empty."}

        # Required columns
        required = ["date_of_purchase", "stock_level", "quantity", "product_id"]
        missing = [c for c in required if c not in data.columns]
        if missing:
            return {"error": f"Missing required columns: {missing}"}

        # Convert and clean date
        data["date_of_purchase"] = pd.to_datetime(data["date_of_purchase"], errors="coerce")
        data = data.dropna(subset=["date_of_purchase"])
        data["month"] = data["date_of_purchase"].dt.to_period("M")

        # ---------- Plot 1: Average Stock Level ----------
        monthly_stock = data.groupby("month")["stock_level"].mean().reset_index()
        stock_plot_path = os.path.join(static_dir, "stock_level_plot.png")

        plt.figure(figsize=(8,5))
        plt.plot(monthly_stock["month"].astype(str), monthly_stock["stock_level"],
                 marker="o", color="green", linewidth=2)
        plt.title("Average Stock Level by Month")
        plt.xlabel("Month")
        plt.ylabel("Average Stock Level")
        plt.xticks(rotation=45)
        plt.tight_layout()
        # Save using absolute path and check afterwards
        plt.savefig(stock_plot_path, bbox_inches="tight")
        plt.close()
        if not os.path.exists(stock_plot_path):
            return {"error": f"Failed to save {stock_plot_path}"}

        # ---------- Plot 2: Monthly Quantity ----------
        monthly_quantity = data.groupby("month")["quantity"].sum().reset_index()
        quantity_plot_path = os.path.join(static_dir, "quantity_plot.png")

        plt.figure(figsize=(8,5))
        plt.bar(monthly_quantity["month"].astype(str), monthly_quantity["quantity"], color="orange")
        plt.title("Monthly Quantity Sold")
        plt.xlabel("Month")
        plt.ylabel("Quantity Sold")
        plt.xticks(rotation=45)
        plt.tight_layout()
        plt.savefig(quantity_plot_path, bbox_inches="tight")
        plt.close()
        if not os.path.exists(quantity_plot_path):
            return {"error": f"Failed to save {quantity_plot_path}"}

        # ---------- Plot 3: Replenishment Need ----------
        replenishment_data = data.groupby("product_id").agg({
            "stock_level": "mean",
            "quantity": "sum"
        }).reset_index()
        replenishment_data["replenishment_need"] = replenishment_data["quantity"] - replenishment_data["stock_level"]
        top_replenishment = replenishment_data.sort_values("replenishment_need", ascending=False).head(10)

        replenishment_plot_path = os.path.join(static_dir, "replenishment_plot.png")
        plt.figure(figsize=(8,5))
        plt.barh(top_replenishment["product_id"].astype(str), top_replenishment["replenishment_need"], color="red")
        plt.title("Top 10 Products Needing Replenishment")
        plt.xlabel("Replenishment Need")
        plt.ylabel("Product ID")
        plt.tight_layout()
        plt.savefig(replenishment_plot_path, bbox_inches="tight")
        plt.close()
        if not os.path.exists(replenishment_plot_path):
            return {"error": f"Failed to save {replenishment_plot_path}"}

        # Summary values
        total_products = int(data["product_id"].nunique())
        avg_stock = round(float(data["stock_level"].mean()), 2)
        total_quantity = int(data["quantity"].sum())

        # Return results and absolute image paths (Flask will build URLs)
        return {
            "total_products": total_products,
            "average_stock": avg_stock,
            "total_quantity": total_quantity
        }

    except Exception as e:
        # Return the traceback in JSON to help debugging
        return {"error": str(e), "traceback": traceback.format_exc()}

# Allow standalone run for quick testing
if __name__ == "__main__":
    print("Running analyze_stock() standalone test...")
    res = analyze_stock()
    print(res)
