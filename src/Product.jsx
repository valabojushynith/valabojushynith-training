import React, { useState, useRef } from "react";

const css = `
  * { box-sizing: border-box; }

  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    max-width: none;
    min-height: 100vh;
    display: block;
    text-align: left;
  }

  .shop-page {
    width: 100%;
    min-height: 100vh;
    background: #f1f3f6;
    font-family: "Segoe UI", Roboto, Arial, sans-serif;
    color: #212121;
  }

  .shop-header {
    width: 100%;
    background: #2874f0;
    color: #fff;
    padding: 14px 32px;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.5px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  }
  .shop-header span { color: #ffe500; font-style: italic; }

  .shop-container {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    width: 100%;
    max-width: none;
    margin: 0;
    padding: 24px 32px;
  }

  .card {
    flex: 1 1 400px;
    background: #fff;
    border-radius: 4px;
    box-shadow: 0 1px 4px rgba(0,0,0,0.15);
    padding: 24px;
  }

  .card h2 {
    margin: 0 0 18px;
    font-size: 18px;
    padding-bottom: 10px;
    border-bottom: 1px solid #e0e0e0;
  }

  .form-grid {
    display: grid;
    grid-template-columns: 120px 1fr;
    row-gap: 14px;
    column-gap: 12px;
    align-items: center;
  }

  .form-grid label {
    font-size: 14px;
    font-weight: 600;
    color: #555;
  }

  .form-grid input {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #c2c2c2;
    border-radius: 2px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .form-grid input:focus {
    border-color: #2874f0;
    box-shadow: 0 0 0 2px rgba(40,116,240,0.15);
  }

  .btn-primary {
    grid-column: 2;
    padding: 12px 20px;
    background: #fb641b;
    color: #fff;
    border: none;
    border-radius: 2px;
    font-size: 15px;
    font-weight: 700;
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: 0 1px 2px rgba(0,0,0,0.2);
    transition: background 0.2s, transform 0.1s;
  }
  .btn-primary:hover { background: #e85a14; }
  .btn-primary:active { transform: scale(0.98); }

  .receipt-row {
    display: flex;
    justify-content: space-between;
    padding: 9px 0;
    font-size: 14px;
    border-bottom: 1px dashed #e0e0e0;
  }
  .receipt-row span:first-child { color: #777; }
  .receipt-row span:last-child { font-weight: 600; }
  .receipt-row.discount span:last-child { color: #388e3c; }

  .receipt-total {
    display: flex;
    justify-content: space-between;
    margin-top: 14px;
    padding-top: 14px;
    border-top: 2px solid #212121;
    font-size: 18px;
    font-weight: 700;
  }
  .receipt-total span:last-child { color: #2874f0; }

  .savings {
    margin-top: 14px;
    padding: 10px 12px;
    background: #e8f5e9;
    color: #2e7d32;
    border-radius: 2px;
    font-size: 13px;
    font-weight: 600;
  }
`;

const money = (n) => `₹${Number(n).toFixed(2)}`;

const ProductInvoice = () => {
  const pidRef = useRef();
  const productRef = useRef();
  const priceRef = useRef();
  const quantityRef = useRef();

  const [pid, setPID] = useState("");
  const [product, setProduct] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [total, setTotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [gst, setGST] = useState(0);
  const [finalBill, setFinalBill] = useState(0);

  const print = () => {
    const p = Number(priceRef.current.value);
    const q = Number(quantityRef.current.value);

    setPID(pidRef.current.value);
    setProduct(productRef.current.value);
    setPrice(p);
    setQuantity(q);

    const t = p * q;

    let d = 0;
    if (t < 20000) {
      d = 0.15 * t;
    } else if (t < 50000) {
      d = 0.21 * t;
    } else {
      d = 0.31 * t;
    }

    const g = t * 0.18;
    const f = t - d + g;

    setTotal(t);
    setDiscount(d);
    setGST(g);
    setFinalBill(f);
  };

  return (
    <>
      <style>{css}</style>

      <div className="shop-page">
        <div className="shop-header">
          Shop<span>Kart</span>
        </div>

        <div className="shop-container">
          {/* Input card */}
          <div className="card">
            <h2>Product Details</h2>
            <div className="form-grid">
              <label>PID</label>
              <input type="number" ref={pidRef} placeholder="e.g. 101" />

              <label>Product Name</label>
              <input type="text" ref={productRef} placeholder="e.g. Wireless Headphones" />

              <label>Price (₹)</label>
              <input type="number" ref={priceRef} placeholder="0.00" />

              <label>Quantity</label>
              <input type="number" ref={quantityRef} placeholder="1" />

              <button className="btn-primary" onClick={print}>
                Generate Invoice
              </button>
            </div>
          </div>

          {/* Invoice card */}
          <div className="card">
            <h2>Product Invoice</h2>

            <div className="receipt-row"><span>PID</span><span>{pid || "-"}</span></div>
            <div className="receipt-row"><span>Product</span><span>{product || "-"}</span></div>
            <div className="receipt-row"><span>Price</span><span>{money(price)}</span></div>
            <div className="receipt-row"><span>Quantity</span><span>{quantity}</span></div>
            <div className="receipt-row"><span>Total</span><span>{money(total)}</span></div>
            <div className="receipt-row discount"><span>Discount</span><span>− {money(discount)}</span></div>
            <div className="receipt-row"><span>GST (18%)</span><span>+ {money(gst)}</span></div>

            <div className="receipt-total">
              <span>Final Bill</span>
              <span>{money(finalBill)}</span>
            </div>

            {discount > 0 && (
              <div className="savings">🎉 You saved {money(discount)} on this order!</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductInvoice;