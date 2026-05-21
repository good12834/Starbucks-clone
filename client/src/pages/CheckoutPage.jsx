import { useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { useCart, useAuth } from '../hooks';
import { api } from '../api.js';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripeKey ? loadStripe(stripeKey) : null;

function LoginPrompt({ onLoginClick }) {
  return (
    <div
      style={{
        background: 'white',
        borderRadius: 20,
        padding: '2rem',
        boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
        textAlign: 'center',
      }}
    >
      <h2
        style={{
          fontFamily: "'Georgia', serif",
          fontWeight: 700,
          fontSize: 18,
          marginBottom: '0.75rem',
        }}
      >
        Sign in to continue
      </h2>
      <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: 14 }}>
        You need to be signed in to place an order and earn Stars.
      </p>
      <button
        onClick={onLoginClick}
        style={{
          background: '#1E3932',
          color: 'white',
          border: 'none',
          borderRadius: 50,
          padding: '14px 32px',
          fontWeight: 700,
          cursor: 'pointer',
          fontSize: 15,
        }}
      >
        Sign In or Create Account
      </button>
    </div>
  );
}

function PaymentForm({ clientSecret, orderId, total, onSuccess, dispatch }) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError('');

    const { error: submitError } = await elements.submit();
    if (submitError) {
      setError(submitError.message);
      setProcessing(false);
      return;
    }

    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/order-success`,
      },
      redirect: 'if_required',
    });

    if (confirmError) {
      if (confirmError.type === 'invalid_request_error' && confirmError.message?.includes('message channel')) {
        setError('Payment was interrupted. Please try again or use a different browser.');
      } else {
        setError(confirmError.message);
      }
      setProcessing(false);
      return;
    }

    const token = localStorage.getItem('token');
    try {
      const result = await api.confirmPayment(orderId, token);
      if (result.success) {
        onSuccess(result);
        dispatch({ type: 'CLEAR' });
      } else {
        setError(result.message || 'Payment could not be confirmed');
      }
    } catch (err) {
      setError(err.message || 'Payment could not be confirmed');
    }
    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      {error && (
        <p style={{ color: '#d32f2f', marginTop: '0.75rem', fontSize: 14 }}>{error}</p>
      )}
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button
          type="submit"
          disabled={!stripe || processing}
          style={{
            flex: 1,
            background: processing ? '#A0A0A0' : '#CBA258',
            color: 'white',
            border: 'none',
            borderRadius: 50,
            padding: '14px',
            fontFamily: "'Georgia', serif",
            fontWeight: 700,
            fontSize: 15,
            cursor: processing ? 'not-allowed' : 'pointer',
          }}
        >
          {processing ? 'Processing…' : `Pay $${total.toFixed(2)}`}
        </button>
      </div>
    </form>
  );
}

function CheckoutPage() {
  const navigate = useNavigate();
  const { items, total, dispatch } = useCart();
  const { user } = useAuth();
  const [placed, setPlaced] = useState(false);
  const [step, setStep] = useState(1);
  const [clientSecret, setClientSecret] = useState('');
  const [orderId, setOrderId] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [orderResult, setOrderResult] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const t = localStorage.getItem('token');
    if (t) {
      setToken(t);
    }
  }, []);

  const fullNameRef = useRef();
  const emailRef = useRef();
  const addressRef = useRef();
  const cityRef = useRef();
  const zipRef = useRef();

  useEffect(() => {
    if (items.length === 0 && !placed) {
      navigate('/menu');
    }
  }, [items, navigate, placed]);

  if (!token) {
    return (
      <div
        style={{
          background: '#FAFAF8',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
        }}
      >
        <LoginPrompt onLoginClick={() => navigate('/account')} />
      </div>
    );
  }

  if (!stripeKey) {
    return (
      <div style={{ background: '#FAFAF8', minHeight: '100vh', padding: '1rem' }}>
        <div style={{ maxWidth: 600, margin: '2rem auto', background: 'white', borderRadius: 20, padding: '2rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Georgia', serif", fontWeight: 700, marginBottom: '1rem' }}>Payment Not Available</h2>
          <p style={{ color: '#666' }}>Stripe is not configured. Please set VITE_STRIPE_PUBLISHABLE_KEY in your .env file.</p>
        </div>
      </div>
    );
  }

  const handleContinueToPayment = async () => {
    const fullName = fullNameRef.current?.value.trim();
    const email = emailRef.current?.value.trim();
    const address = addressRef.current?.value.trim();
    const city = cityRef.current?.value.trim();
    const zipCode = zipRef.current?.value.trim();

    if (!fullName || !email || !address || !city || !zipCode) {
      setError('Please fill in all delivery fields');
      return;
    }

    setError('');
    setProcessing(true);

    try {
      const token = localStorage.getItem('token');
      const orderItems = items.map((i) => ({ product_id: Number(i.id), quantity: Number(i.qty) }));
      const delivery = { fullName, email, address, city, zipCode };

      const result = await api.createPaymentIntent(orderItems, '', delivery, token);

      if (result.clientSecret) {
        setClientSecret(result.clientSecret);
        setOrderId(result.orderId);
        setStep(2);
      } else {
        setError(result.error || result.message || 'Failed to initialize payment');
      }
    } catch (err) {
      if (err.status === 401) {
        setError('Session expired. Please sign in again.');
        localStorage.removeItem('token');
        navigate('/account');
      } else {
        setError(err.message || 'Failed to initialize payment');
      }
    } finally {
      setProcessing(false);
    }
  };

  const handleOrderSuccess = (result) => {
    setOrderResult(result);
    setPlaced(true);
  };

  if (placed) {
    return (
      <div
        style={{
          background: '#FAFAF8',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
        }}
      >
        <div
          style={{
            background: 'white',
            borderRadius: 24,
            padding: '2rem',
            maxWidth: 440,
            width: '100%',
            boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
            textAlign: 'center',
          }}
        >
          <CheckCircleIcon style={{ fontSize: 40, color: '#1E3932' }} />
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontWeight: 900,
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              marginBottom: 12,
              color: '#1E3932',
            }}
          >
            Order Placed!
          </h2>
          <p style={{ color: '#666', marginBottom: '2rem', fontSize: 14 }}>
            Your order is being prepared. Estimated ready time: 10–15 min
          </p>
          <div
            style={{
              background: '#F5F0E8',
              borderRadius: 16,
              padding: '1rem',
              marginBottom: '2rem',
              fontFamily: "'Georgia', serif",
              fontWeight: 700,
              fontSize: 18,
              color: '#CBA258',
            }}
          >
            Order #SB{orderResult?.orderId || orderId || '-----'}
          </div>
          {orderResult?.starsEarned > 0 && (
            <p style={{ color: '#1E3932', marginBottom: '1.5rem', fontSize: 14 }}>
              You earned {orderResult.starsEarned} Stars!
            </p>
          )}
          <button
            onClick={() => {
              dispatch({ type: 'CLEAR' });
              navigate('/');
            }}
            style={{
              background: '#1E3932',
              color: 'white',
              border: 'none',
              borderRadius: 50,
              padding: '12px 32px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#FAFAF8', minHeight: '100vh', padding: '1rem' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <h1
          style={{
            fontFamily: "'Georgia', serif",
            fontWeight: 900,
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            marginBottom: '1.5rem',
          }}
        >
          Checkout
        </h1>
        {error && (
          <div
            style={{
              background: '#FFF3F0',
              border: '1px solid #FFCCC7',
              borderRadius: 12,
              padding: '12px 16px',
              marginBottom: '1rem',
              color: '#D32F2F',
              fontSize: 14,
            }}
          >
            {error}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
          <div>
            {step === 1 && (
              <div
                style={{
                  background: 'white',
                  borderRadius: 20,
                  padding: '1.5rem',
                  boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                }}
              >
                <h2
                  style={{
                    fontFamily: "'Georgia', serif",
                    fontWeight: 700,
                    fontSize: 18,
                    marginBottom: '1rem',
                  }}
                >
                  Delivery Details
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <input
                    ref={fullNameRef}
                    defaultValue={user?.name || ''}
                    placeholder="Full Name"
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      border: '2px solid #E0DDD6',
                      fontSize: 15,
                      outline: 'none',
                    }}
                  />
                  <input
                    ref={emailRef}
                    defaultValue={user?.email || ''}
                    placeholder="Email"
                    type="email"
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      border: '2px solid #E0DDD6',
                      fontSize: 15,
                      outline: 'none',
                    }}
                  />
                  <input
                    ref={addressRef}
                    placeholder="Address"
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      border: '2px solid #E0DDD6',
                      fontSize: 15,
                      outline: 'none',
                    }}
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <input
                      ref={cityRef}
                      placeholder="City"
                      style={{
                        padding: 14,
                        borderRadius: 12,
                        border: '2px solid #E0DDD6',
                        fontSize: 15,
                        outline: 'none',
                      }}
                    />
                    <input
                      ref={zipRef}
                      placeholder="Zip Code"
                      style={{
                        padding: 14,
                        borderRadius: 12,
                        border: '2px solid #E0DDD6',
                        fontSize: 15,
                        outline: 'none',
                      }}
                    />
                  </div>
                </div>
                <button
                  onClick={handleContinueToPayment}
                  disabled={processing}
                  style={{
                    marginTop: '1rem',
                    background: processing ? '#A0A0A0' : '#1E3932',
                    color: 'white',
                    border: 'none',
                    borderRadius: 50,
                    padding: '14px 32px',
                    fontWeight: 700,
                    cursor: processing ? 'not-allowed' : 'pointer',
                    fontSize: 15,
                  }}
                >
                  Continue to Payment{' '}
                  <ArrowForwardIcon
                    style={{ fontSize: 16, verticalAlign: 'middle', marginLeft: 4 }}
                  />
                </button>
              </div>
            )}
            {step === 2 && clientSecret && (
              <div
                style={{
                  background: 'white',
                  borderRadius: 20,
                  padding: '1.5rem',
                  boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                }}
              >
                <h2
                  style={{
                    fontFamily: "'Georgia', serif",
                    fontWeight: 700,
                    fontSize: 18,
                    marginBottom: '1rem',
                  }}
                >
                  Payment
                </h2>
                <Elements
                  stripe={stripePromise}
                  options={{
                    clientSecret,
                    appearance: { theme: 'stripe' },
                  }}
                >
                  <PaymentForm
                    clientSecret={clientSecret}
                    orderId={orderId}
                    total={total}
                    onSuccess={handleOrderSuccess}
                    dispatch={dispatch}
                  />
                </Elements>
                <button
                  onClick={() => setStep(1)}
                  style={{
                    marginTop: '1rem',
                    background: 'transparent',
                    border: '2px solid #1E3932',
                    color: '#1E3932',
                    borderRadius: 50,
                    padding: '14px 24px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <ArrowBackIcon
                    style={{ fontSize: 16, verticalAlign: 'middle', marginRight: 4 }}
                  />{' '}
                  Back
                </button>
              </div>
            )}
          </div>
          <div
            style={{
              background: 'white',
              borderRadius: 20,
              padding: '1.5rem',
              boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
            }}
          >
            <h3
              style={{
                fontFamily: "'Georgia', serif",
                fontWeight: 700,
                fontSize: 18,
                marginBottom: '1rem',
              }}
            >
              Order Summary
            </h3>
            {items.map((i) => (
              <div
                key={i.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                  fontSize: 14,
                }}
              >
                <span style={{ color: '#555' }}>
                  {i.name} × {i.qty}
                </span>
                <span style={{ fontWeight: 700 }}>${(i.price * i.qty).toFixed(2)}</span>
              </div>
            ))}
            <div
              style={{
                borderTop: '2px solid #E0DDD6',
                paddingTop: '1rem',
                marginTop: '0.5rem',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontFamily: "'Georgia', serif", fontWeight: 700 }}>Total</span>
              <span
                style={{
                  fontFamily: "'Georgia', serif",
                  fontWeight: 700,
                  color: '#1E3932',
                  fontSize: 18,
                }}
              >
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
