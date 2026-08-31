import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useStore } from "../../../context/StoreContext";
import "./PaymentSuccess.css";

function PaymentSuccess() {
  const { API_URL, authHeaders, clearCartAfterOrder, token } = useStore();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("Verifying your payment...");

  useEffect(() => {
    const verify = async () => {
      const orderId = searchParams.get("orderId");
      const sessionId = searchParams.get("sessionId");
      if (!token || !orderId || !sessionId) {
        setStatus("error");
        setMessage("Payment details are incomplete. Open My Orders to check the order status.");
        return;
      }
      try {
        await axios.post(
          API_URL + "/api/orders/verify",
          { orderId, sessionId },
          { headers: authHeaders() }
        );
        clearCartAfterOrder();
        setStatus("success");
        setMessage("Payment confirmed. Your food is being prepared.");
      } catch (error) {
        setStatus("error");
        setMessage(error.response?.data?.message || "We could not verify this payment.");
      }
    };
    verify();
  }, [API_URL, authHeaders, clearCartAfterOrder, searchParams, token]);

  return (
    <div className="app payment-result-page">
      <div className={"payment-result-card " + status}>
        <i
          className={
            status === "success"
              ? "fa-solid fa-circle-check"
              : status === "error"
                ? "fa-solid fa-circle-exclamation"
                : "fa-solid fa-spinner fa-spin"
          }
          aria-hidden="true"
        />
        <h1>{status === "success" ? "Payment Successful" : status === "error" ? "Payment Check Failed" : "Please Wait"}</h1>
        <p>{message}</p>
        {status !== "verifying" && <Link to="/my-orders">View My Orders</Link>}
      </div>
    </div>
  );
}

export default PaymentSuccess;
