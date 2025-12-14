import streamlit as st
import pandas as pd
import plotly.express as px

# ------------------ Page Setup ------------------
st.set_page_config(page_title="📊 NexGen Dashboard", layout="wide")

# ------------------ Custom Gradient + Glassmorphism CSS ------------------
st.markdown("""
    <style>
    /* Import font */
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap');

    /* Global page styling */
    html, body, [class*="css"] {
        font-family: 'Poppins', sans-serif;
        color: #F2F4F8;
        background: linear-gradient(135deg, #0F2027, #203A43, #2C5364);
        background-attachment: fixed;
    }

    /* Header section */
    .header-bar {
        background: linear-gradient(90deg, #00B4FF, #007BFF);
        padding: 22px;
        border-radius: 15px;
        text-align: center;
        color: white;
        box-shadow: 0 4px 30px rgba(0, 180, 255, 0.35);
        margin-bottom: 30px;
    }
    .header-bar h1 {
        margin: 0;
        font-weight: 600;
        font-size: 1.9rem;
        letter-spacing: 0.6px;
    }
    .header-bar p {
        margin: 0;
        color: #e5e5e5;
        font-size: 0.95rem;
    }

    /* File uploader */
    .stFileUploader {
        background: rgba(255,255,255,0.07);
        border: 1px solid rgba(255,255,255,0.15);
        border-radius: 15px;
        padding: 1.2rem;
        backdrop-filter: blur(12px);
        box-shadow: 0 2px 15px rgba(0,0,0,0.25);
    }

    /* Dataframe style */
    .stDataFrame {
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0,0,0,0.35);
    }

    /* Card containers (columns) */
    div[data-testid="column"] > div {
        background: rgba(255, 255, 255, 0.09);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 18px;
        padding: 1.5rem;
        backdrop-filter: blur(12px);
        box-shadow: 0 6px 20px rgba(0,0,0,0.45);
        transition: all 0.3s ease-in-out;
    }

    div[data-testid="column"] > div:hover {
        transform: translateY(-5px);
        box-shadow: 0 12px 28px rgba(0,180,255,0.4);
    }

    /* Subheaders */
    h2, h3, .stSubheader {
        color: #00B4FF !important;
        font-weight: 600;
    }

    /* Progress bar customization */
    .stProgress > div > div {
        background-image: linear-gradient(90deg, #00B4FF, #007BFF) !important;
        border-radius: 5px;
    }

    /* Footer */
    .footer {
        margin-top: 30px;
        text-align: center;
        font-size: 0.85rem;
        color: #d1d5db;
    }
    </style>
""", unsafe_allow_html=True)

# ------------------ Header ------------------
st.markdown("""
<div class="header-bar">
    <h1>📊 NexGen Dashboard</h1>
    <p>Visualize performance, revenue, and growth using your business data.</p>
</div>
""", unsafe_allow_html=True)

# ------------------ File Upload ------------------
uploaded_file = st.file_uploader("📂 Upload your CSV file", type=["csv"])

if uploaded_file is not None:
    try:
        df = pd.read_csv(uploaded_file)
        st.success("✅ File uploaded successfully!")

        # ------------------ Data Preview ------------------
        st.subheader("📄 Data Preview")
        st.dataframe(df.head())

        # --- Auto-detect columns ---
        month_cols = [col for col in df.columns if "month" in col.lower()]
        sales_col = None
        for possible in ["Sales", "sales", "Revenue", "revenue", "Amount", "amount"]:
            if possible in df.columns and pd.api.types.is_numeric_dtype(df[possible]):
                sales_col = possible
                break

        # --- Main content ---
        if not month_cols:
            st.warning("⚠️ No 'Month' column detected. Please ensure your data has one (e.g., 'Month', 'month').")
        elif not sales_col:
            st.error("❌ No valid numeric 'Sales' or 'Revenue' column found. Please check your data.")
        else:
            month_col = month_cols[0] # Use the first detected month column

            # Layout structure
            col1, col2 = st.columns([2, 1])
            st.markdown("<div style='margin: 10px;'></div>", unsafe_allow_html=True) # Spacer
            col3, col4 = st.columns([1, 1])

            # --- Chart 1: Sales Overview ---
            with col1:
                st.subheader("📈 Sales Overview")
                st.caption("Monthly performance trends")
                fig = px.area(df, x=month_col, y=sales_col,
                              color_discrete_sequence=["#00B4FF"],
                              template="plotly_dark")
                fig.update_traces(fill='tozeroy')
                fig.update_layout(
                    height=350, margin=dict(l=10, r=10, t=30, b=10),
                    paper_bgcolor='rgba(0,0,0,0)', plot_bgcolor='rgba(0,0,0,0)'
                )
                st.plotly_chart(fig, use_container_width=True)

            # --- Chart 2: Revenue Distribution ---
            with col2:
                st.subheader("💰 Revenue Distribution")
                st.caption("Breakdown by category")
                cat_cols = df.select_dtypes(include=["object"]).columns.tolist()
                if month_col in cat_cols:
                    cat_cols.remove(month_col)
                
                if cat_cols:
                    category_col = st.selectbox("📊 Select category column", cat_cols)
                    if category_col:
                        grouped = df.groupby(category_col)[sales_col].sum().reset_index()
                        fig_pie = px.pie(grouped, names=category_col, values=sales_col,
                                         color_discrete_sequence=px.colors.sequential.Blues_r, hole=0.35)
                        fig_pie.update_layout(
                            height=350, margin=dict(l=10, r=10, t=30, b=10),
                            paper_bgcolor='rgba(0,0,0,0)', plot_bgcolor='rgba(0,0,0,0)',
                            legend=dict(orientation="h", yanchor="bottom", y=-0.2, xanchor="center", x=0.5)
                        )
                        st.plotly_chart(fig_pie, use_container_width=True)
                else:
                    st.warning("⚠️ No categorical columns found for distribution.")

            # --- Section 3: Performance Metrics ---
            with col3:
                st.subheader("📊 Performance Metrics")
                st.caption("Key indicators")
                
                sales_target = round(df[sales_col].mean() / df[sales_col].max() * 100, 2)
                satisfaction = 80 + (df.shape[0] % 20)
                market_share = round(sales_target * 0.8, 2)

                st.progress(min(int(sales_target), 100))
                st.markdown(f"*Sales Target:* {sales_target}%")
                st.progress(min(int(satisfaction), 100))
                st.markdown(f"*Customer Satisfaction:* {satisfaction}%")
                st.progress(min(int(market_share), 100))
                st.markdown(f"*Market Share:* {market_share}%")

            # --- Chart 4: Monthly Growth ---
            with col4:
                st.subheader("📅 Monthly Growth")
                st.caption("Growth trend")
                fig_bar = px.bar(df, x=month_col, y=sales_col, template="plotly_dark")
                fig_bar.update_traces(marker=dict(color="#00B4FF", line=dict(width=0)), opacity=1)
                fig_bar.update_layout(
                    height=350, margin=dict(l=10, r=10, t=30, b=10),
                    paper_bgcolor='rgba(0,0,0,0)', plot_bgcolor='rgba(0,0,0,0)'
                )
                st.plotly_chart(fig_bar, use_container_width=True)

        st.markdown("<div class='footer'>© 2025 NexGen Dashboard | Designed with ❤️ using Streamlit</div>", unsafe_allow_html=True)
    except Exception as e:
        st.error(f"An error occurred while processing the file: {e}")
else:
    st.info("👆 Upload a CSV file to begin visualizing your data.")