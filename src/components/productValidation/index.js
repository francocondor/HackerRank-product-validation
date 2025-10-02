import React, { useState } from "react";
import "./index.css";

function ProductValidation() {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');

  const [touched, setTouched] = useState({ name: false, quantity: false });

  const validateName = (value) => value.trim() !== '';
  const valueQuantity = (value) => {
    if (value === '' || value === null || value === undefined) return false;
    const n = Number(value);
    return !Number.isNaN(n) && n > 0;
  };

  const showNameError = touched.name && !validateName(name);
  const showQuantityError = touched.quantity && !valueQuantity(quantity);

  const isSubmitDisabled = !validateName(name) || !valueQuantity(quantity);


  return (
    <div className="layout-column justify-contents-center align-items-center">
      <section className="card pa-50">
        <form
          className="layout-column"
          noValidate>
          <label>
            <input
              type="text"
              onInput={(e) => {
                setName(e.target.value);
                setTouched((t) => ({ ...t, name: true }));
              }}
              onBlur={null}
              data-testid="name-input"
              className={`white large outlined`}
              placeholder="Product name"
              value={name}
            />
            {showNameError && (
              <p className="error-text form-hint" data-testid="name-input-error">
                Product name is required
              </p>
            )}
          </label>

          <label>
            <input
              type="number"
              data-testid="quantity-input"
              onInput={(e) => {
                setQuantity(e.target.value);
                setTouched((t) => ({ ...t, quantity: true }));
              }}
              onBlur={null}
              className={`white large outlined`}
              placeholder="Quantity"
              value={quantity}
            />
            {showQuantityError && (
              <p className="error-text form-hint" data-testid="quantity-input-error">
                Quantity is required
              </p>
            )}
          </label>

          <button
            className="mt-50"
            type="submit"
            data-testid="submit-button"
            disabled={isSubmitDisabled}
          >
            Submit
          </button>
        </form>
      </section>
    </div>
  );
}

export default ProductValidation;
