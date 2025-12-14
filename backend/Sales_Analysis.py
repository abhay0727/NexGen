import matplotlib.pyplot as plt
import pandas as pd
import os

def analyze_sales():
    # Make sure the static folder exists
    os.makedirs("static", exist_ok=True)

    # Load dataset
    data = pd.read_csv('cleaned_sales_data.csv')

    # Convert date column
    data['date_of_purchase'] = pd.to_datetime(data['date_of_purchase'])
    data['month'] = data['date_of_purchase'].dt.to_period('M')

    # --- Chart 1: Revenue by Month ---
    monthly_revenue = data.groupby('month')['amount'].sum().reset_index()

    plt.figure(figsize=(8, 5))
    plt.plot(monthly_revenue['month'].astype(str), monthly_revenue['amount'],
             marker='o', color='blue', linewidth=2)
    plt.title('Monthly Revenue')
    plt.xlabel('Month')
    plt.ylabel('Revenue (₹)')
    plt.xticks(rotation=45)
    plt.tight_layout()
    plt.savefig('static/revenue_plot.png')
    plt.close()

    # --- Chart 2: Quantity by Month ---
    monthly_quantity = data.groupby('month')['quantity'].sum().reset_index()

    plt.figure(figsize=(8, 5))
    plt.bar(monthly_quantity['month'].astype(str), monthly_quantity['quantity'],
            color='orange')
    plt.title('Monthly Quantity Sold')
    plt.xlabel('Month')
    plt.ylabel('Quantity')
    plt.xticks(rotation=45)
    plt.tight_layout()
    plt.savefig('static/growth_plot.png')
    plt.close()

    # Return JSON data
    return {
        "total_revenue": float(monthly_revenue['amount'].sum()),
        "total_quantity": int(monthly_quantity['quantity'].sum())
    }
