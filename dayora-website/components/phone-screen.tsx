import { CalendarDays, Heart, Gift, Sparkles, ChevronRight } from "lucide-react";

/** The Dayora home screen, shared by the CSS phone and the 3D phone. */
export function HomeScreen() {
  return (
    <div className="phone-screen">
      <div className="phone-topline"><span>9:41</span><span>● ● ▰</span></div>
      <div className="phone-greeting">
        <span>MONDAY, DECEMBER 7</span>
        <strong>Hey, sunshine <span>☀️</span></strong>
        <small>A lovely day to remember.</small>
      </div>
      <div className="phone-countdown">
        <div className="countdown-top"><span>UP NEXT</span><span className="tiny-pill">Holiday magic</span></div>
        <div className="countdown-art">🎄</div>
        <strong>Christmas Day</strong>
        <div className="count-number">18 <small>days to go</small></div>
        <div className="count-progress"><i /></div>
      </div>
      <div className="phone-section-heading"><strong>Little things ahead</strong><span>See all</span></div>
      <div className="phone-event">
        <span className="event-emoji event-pink">💐</span>
        <span><b>Mum&apos;s birthday</b><small>Saturday · Dec 12</small></span>
        <ChevronRight size={15} />
      </div>
      <div className="phone-event">
        <span className="event-emoji event-yellow">☕</span>
        <span><b>Sunday coffee date</b><small>Sunday · Dec 13</small></span>
        <ChevronRight size={15} />
      </div>
      <div className="phone-tabbar">
        <span className="active"><CalendarDays size={16} />Home</span>
        <span><Heart size={16} />People</span>
        <span><Gift size={16} />Plans</span>
        <span><Sparkles size={16} />You</span>
      </div>
    </div>
  );
}

/** Flat CSS phone: the fast-loading fallback for the 3D phone. */
export function CssPhone() {
  return (
    <div className="phone-frame">
      <div className="phone-island" />
      <HomeScreen />
    </div>
  );
}
