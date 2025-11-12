import './PopupStyle.css'; // Optional CSS file for styling the popup

const Popup = ({ onClose, message }) => {
  return (
    <div className="unique-popup-overlay">
    <div className="unique-popup-box">
      <h2>Plan Expiry Warning</h2>
      <p>{message}</p>
      <button onClick={onClose} className="unique-close-btn">Close</button>
    </div>
  </div>
  );
};
export default Popup;