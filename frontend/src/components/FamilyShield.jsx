
import { useState } from "react";
import { ShieldCheck, Calculator, RotateCcw, Info } from "lucide-react";
import { calculateFamilyShield } from "../services/api";
import "./family-shield.css";

const initialValues = {
  annual_income: "600000",
  support_years: "15",
  outstanding_loans: "1000000",
  future_goals: "1500000",
  existing_savings: "500000",
  existing_life_cover: "2000000",
};

const fields = [
  {
    name: "annual_income",
    label: "Annual household income",
    hint: "Your current yearly income",
  },
  {
    name: "support_years",
    label: "Years of family support",
    hint: "How many years should income support be estimated?",
  },
  {
    name: "outstanding_loans",
    label: "Outstanding loans",
    hint: "Home, personal or other outstanding loans",
  },
  {
    name: "future_goals",
    label: "Future family goals",
    hint: "Education, major milestones and other goals",
  },
  {
    name: "existing_savings",
    label: "Existing savings and assets",
    hint: "Resources you want to account for",
  },
  {
    name: "existing_life_cover",
    label: "Existing life insurance cover",
    hint: "Total current life insurance cover",
  },
];

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function FamilyShield() {
  const [values, setValues] = useState(initialValues);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));

    setResult(null);
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    const payload = {};

    for (const field of fields) {
      const value = values[field.name];

      if (value === "" || !Number.isFinite(Number(value))) {
        setError(`Please enter a valid value for ${field.label}.`);
        return;
      }

      payload[field.name] = Number(value);
    }

    setLoading(true);

    try {
      const data = await calculateFamilyShield(payload);
      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function resetCalculator() {
    setValues(initialValues);
    setResult(null);
    setError("");
  }

  return (
    <div className="family-shield-page">
      <div className="fs-heading">
        <div>
          <span className="fs-eyebrow">FAMILY PROTECTION PLANNER</span>
          <h1>FamilyShield</h1>
          <p>
            Understand your family's indicative life protection needs.
          </p>
        </div>

        <div className="fs-heading-icon">
          <ShieldCheck size={28} />
        </div>
      </div>

      <div className="fs-info-banner">
        <Info size={19} />
        <p>
          Enter your financial assumptions to estimate your family's
          protection requirement. This is an educational calculation,
          not an insurance recommendation.
        </p>
      </div>

      <div className="fs-layout">
        <form className="fs-form-card" onSubmit={handleSubmit}>
          <div className="fs-card-heading">
            <div className="fs-card-icon">
              <Calculator size={20} />
            </div>
            <div>
              <h2>Your financial information</h2>
              <p>All amounts are entered in Indian Rupees (₹).</p>
            </div>
          </div>

          <div className="fs-fields">
            {fields.map((field) => (
              <label className="fs-field" key={field.name}>
                <span>{field.label}</span>
                <input
                  type="number"
                  name={field.name}
                  min="0"
                  max={
                    field.name === "support_years"
                      ? "40"
                      : field.name === "annual_income"
                        ? "1000000000"
                        : "10000000000"
                  }
                  step="1"
                  required
                  value={values[field.name]}
                  onChange={handleChange}
                />
                <small>{field.hint}</small>
              </label>
            ))}
          </div>

          {error && <div className="fs-error">{error}</div>}

          <div className="fs-actions">
            <button
              type="submit"
              className="fs-submit"
              disabled={loading}
            >
              {loading ? "Calculating..." : "Calculate protection gap"}
            </button>

            <button
              type="button"
              className="fs-reset"
              onClick={resetCalculator}
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </form>

        <div className="fs-results-card">
          <span className="fs-eyebrow">YOUR ESTIMATE</span>
          <h2>Protection overview</h2>

          {!result ? (
            <div className="fs-empty">
              <div className="fs-empty-icon">
                <ShieldCheck size={35} />
              </div>
              <h3>Your results will appear here</h3>
              <p>
                Complete the financial information and calculate
                your indicative protection gap.
              </p>
            </div>
          ) : (
            <div className="fs-result-content">
              <div className="fs-result-primary">
                <span>Indicative protection gap</span>
                <strong>{formatINR(result.protection_gap)}</strong>
                <small>Estimated shortfall based on your inputs</small>
              </div>

              <div className="fs-result-row">
                <span>Estimated protection need</span>
                <strong>
                  {formatINR(result.estimated_protection_need)}
                </strong>
              </div>

              <div className="fs-result-row">
                <span>Existing life cover</span>
                <strong>
                  {formatINR(result.existing_life_cover)}
                </strong>
              </div>

              <div className="fs-breakdown">
                <h3>Calculation breakdown</h3>

                {[
                  ["Income support", result.breakdown.income_support],
                  ["Outstanding loans", result.breakdown.outstanding_loans],
                  ["Future goals", result.breakdown.future_goals],
                  ["Existing savings", -result.breakdown.existing_savings],
                ].map(([label, amount]) => (
                  <div className="fs-result-row" key={label}>
                    <span>{label}</span>
                    <strong>{formatINR(amount)}</strong>
                  </div>
                ))}
              </div>

              <div className="fs-disclaimer">
                <Info size={16} />
                <p>{result.disclaimer}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
