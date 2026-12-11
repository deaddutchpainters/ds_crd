import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../../tokens/tokens.css';
import './demo.css';
import { Radio } from '../radio';

const speeds = [
  { value: 'standard', label: 'Standard', description: 'Arrives in 3 to 5 working days · free' },
  { value: 'express', label: 'Express', description: 'Arrives in 1 to 2 days · £6' },
  { value: 'next-day', label: 'Next day', description: 'Sold out today', disabled: true },
];

function Checkout() {
  const [payment, setPayment] = useState<string | null>(null);
  const [tried, setTried] = useState(false);
  const error = tried && !payment ? 'Choose a payment method' : undefined;
  return (
    <form
      className="demo-card"
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
      }}
    >
      <p className="demo-step">Step 3 of 3</p>
      <h2 className="demo-title">Payment</h2>
      <Radio
        label="Payment method"
        name="payment"
        value={payment}
        onChange={setPayment}
        error={error}
        options={[
          { value: 'card', label: 'Card' },
          { value: 'paypal', label: 'PayPal' },
          { value: 'bank', label: 'Bank transfer', description: 'Your order ships once the payment clears' },
        ]}
      />
      <button className="demo-button" type="submit">
        Continue
      </button>
      {tried && payment && <p className="demo-note">Thanks, paying by {payment}.</p>}
    </form>
  );
}

function Examples() {
  return (
    <div className="demo-grid">
      <section className="demo-card">
        <p className="demo-step">Step 2 of 3</p>
        <h2 className="demo-title">Delivery</h2>
        <Radio label="Delivery speed" hint="Choose how fast you need your order" options={speeds} defaultValue="standard" />
      </section>
      <Checkout />
      <section className="demo-card">
        <h2 className="demo-title">Survey</h2>
        <Radio
          label="How did you hear about us?"
          options={[
            { value: 'search', label: 'Search engine' },
            { value: 'friend', label: 'A friend or colleague' },
            { value: 'social', label: 'Social media' },
            { value: 'none', label: 'Prefer not to say' },
          ]}
        />
      </section>
      <section className="demo-card">
        <h2 className="demo-title">Disabled until unlocked</h2>
        <Radio
          label="Delivery speed"
          hint="Enter your postcode to see delivery options"
          disabled
          options={speeds.map((s) => ({ ...s, disabled: false }))}
        />
      </section>
      <section className="demo-card demo-narrow">
        <h2 className="demo-title">Long labels wrap</h2>
        <Radio
          label="Gift wrap"
          defaultValue="each"
          options={[
            { value: 'each', label: 'Wrap each item separately, with a handwritten card' },
            { value: 'none', label: 'No wrapping' },
          ]}
        />
      </section>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  return (
    <main className="demo" data-theme={theme}>
      <header className="demo-header">
        <h1>Radio</h1>
        <button className="demo-button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </header>
      <p className="demo-intro">
        Try the keyboard: Tab into a Radio, then use the arrow keys. Press Continue on Payment without choosing to see the
        error.
      </p>
      <Examples />
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
