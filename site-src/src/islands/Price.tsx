import { ShineBorder } from "@/components/ui/shine-border";
import { reduced } from "@/lib/reduced";

export default function Price() {
  return (
    <>
      {!reduced && <ShineBorder borderWidth={1.5} duration={16} shineColor={["rgba(20,20,20,0.5)", "rgba(20,20,20,0.12)"]} />}
      <div className="amt">$9.99<small>Lifetime Pro, one payment</small></div>
      <div>
        <h2>one payment. lifetime pro.</h2>
        <p className="lede" style={{ marginTop: 16 }}>Unlock all Token Range features with one payment. Lifetime Pro includes future updates and new features as they arrive. No subscription. No recurring fees.</p>
        <div className="btn-row">
          {/* Second and last copy of the App Store link. See the hero. */}
          <span className="btn" aria-disabled="true">Coming soon to the App Store</span>
        </div>
        <p className="note">iOS 17+ &middot; US price, never a subscription</p>
      </div>
    </>
  );
}
