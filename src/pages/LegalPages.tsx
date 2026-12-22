import { useStore } from '../context/StoreContext';

export function PrivacyPage() {
  const { state } = useStore();
  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 space-y-6">
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230]">
        Privacy Policy
      </h1>
      <p className="text-sm text-[#6E4350] leading-relaxed">
        This website is a frontend demonstration storefront for {state.config.name}, Wadhwan, Surendranagar, Gujarat.
      </p>
      <div className="space-y-4 text-sm text-[#2F111A] leading-relaxed border-t border-[#F1C99B] pt-6">
        <p>
          <strong>Local Browser Storage:</strong> Cart items, menu edits, demo customer profiles, saved delivery addresses, contact inquiries, and demo orders are stored strictly inside your own browser’s LocalStorage. No data is transmitted to a remote database server by this application.
        </p>
        <p>
          <strong>No Passwords or Payment Cards:</strong> This demo does not collect, store, or process real passwords, bank accounts, UPI PINs, or payment card details.
        </p>
        <p>
          <strong>Embedded Maps:</strong> The Contact and Homepage location sections embed Google Maps so visitors can locate the restaurant. Interacting with the embedded map is subject to Google’s privacy policy.
        </p>
        <p>
          <strong>Contact:</strong> For inquiries regarding privacy or actual restaurant orders, please call {state.config.phone}.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  const { state } = useStore();
  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 space-y-6">
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230]">
        Terms &amp; Conditions
      </h1>
      <div className="space-y-4 text-sm text-[#2F111A] leading-relaxed border-t border-[#F1C99B] pt-6">
        <p>
          <strong>Demo Ordering Notice:</strong> Orders submitted through this frontend interface are stored locally as sample demonstrations and are not automatically dispatched to the kitchen of {state.config.name}.
        </p>
        <p>
          <strong>Sample Pricing:</strong> Displayed menu and thali prices (in Indian Rupees, ₹) are editable sample values configured in the demo store and may vary from in-restaurant pricing.
        </p>
        <p>
          <strong>Payments &amp; Delivery Tracking:</strong> Real online payments and live delivery tracking require secure backend and payment gateway integration.
        </p>
        <p>
          <strong>Admin Demo Interface:</strong> The included Admin Dashboard is strictly a client-side demonstration without server-side authentication.
        </p>
      </div>
    </div>
  );
}
