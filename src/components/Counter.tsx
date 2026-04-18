import React from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import {
  increment,
  decrement,
  incrementAsync,
} from "@/store/slice/counterSlice";

const Counter: React.FC = () => {
  const { value, loading } = useAppSelector((state) => state.counter);
  const dispatch = useAppDispatch();

  return (
    <div className="counter-container">
      <h1 className="counter-title">Redux Saga Counter</h1>
      <div className="counter-card">
        <div className="counter-display">
          <span className={`counter-value ${loading ? "loading" : ""}`}>
            {value}
          </span>
        </div>
        <div className="counter-controls">
          <button
            className="btn btn-decrement"
            onClick={() => dispatch(decrement())}
            aria-label="Decrement"
          >
            -
          </button>
          <button
            className="btn btn-increment"
            onClick={() => dispatch(increment())}
            aria-label="Increment"
          >
            +
          </button>
        </div>
        <button
          className={`btn btn-async ${loading ? "btn-disabled" : ""}`}
          onClick={() => dispatch(incrementAsync())}
          disabled={loading}
        >
          {loading ? "Incrementing..." : "Increment Async (+1s)"}
        </button>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .counter-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem;
        }

        .counter-title {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 2.5rem;
          color: #1e293b;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .counter-card {
          background: #ffffff;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 3rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2.5rem;
          width: 360px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .counter-display {
          font-size: 5rem;
          font-weight: 700;
          color: #0f172a;
          line-height: 1;
        }

        .counter-value.loading {
          color: #94a3b8;
        }

        .counter-controls {
          display: flex;
          gap: 1.5rem;
          width: 100%;
        }

        .btn {
          cursor: pointer;
          border: 2px solid #e2e8f0;
          background: #ffffff;
          color: #0f172a;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          transition: all 0.15s ease-in-out;
        }

        .btn:hover:not(.btn-disabled) {
          border-color: #000;
          background: #f8fafc;
        }

        .btn-increment, .btn-decrement {
          flex: 1;
          height: 72px;
          border-radius: 8px;
          font-size: 1.75rem;
        }

        .btn-async {
          width: 100%;
          height: 56px;
          border-radius: 8px;
          font-size: 1rem;
          background: #0f172a;
          color: #ffffff;
          border: none;
        }

        .btn-async:hover:not(.btn-disabled) {
          background: #334155;
        }

        .btn-disabled {
          opacity: 0.4;
          cursor: not-allowed;
          background: #f1f5f9;
          border-color: #e2e8f0;
          color: #94a3b8;
        }
      `,
        }}
      />
    </div>
  );
};

export default Counter;
