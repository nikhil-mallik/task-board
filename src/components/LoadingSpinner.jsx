import { SPINNER_TEXT } from '../constants/appConstants';

function LoadingSpinner() {
  return (
    <div className="spinner-overlay" aria-busy="true" aria-live="polite">
      <div className="spinner-container">
        <div className="spinner-circle"></div>
        <p className="spinner-text">{SPINNER_TEXT}</p>
      </div>
    </div>
  );
}

export default LoadingSpinner;
