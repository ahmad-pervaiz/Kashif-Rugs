import { useEffect, useRef, useState } from 'react';
import { api } from '../services/api';
import './RugReviews.css';

function Stars({ rating }) {
  return <span className="review-stars" role="img" aria-label={`${rating} out of 5 stars`}><span aria-hidden="true">{'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}</span></span>;
}

export default function RugReviews({ id }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [sort, setSort] = useState('newest');
  const [filter, setFilter] = useState('all');
  const [formOpen, setFormOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [busy, setBusy] = useState(false);
  const nameInput = useRef(null);

  useEffect(() => {
    let active = true;
    setLoading(true); setLoadError('');
    api.get(`/carpets/${id}/reviews`).then(response => {
      if (active) setReviews(response.data);
    }).catch(() => {
      if (active) setLoadError('Reviews could not be loaded. Please try again.');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, attempt]);

  useEffect(() => { if (formOpen) nameInput.current?.focus(); }, [formOpen]);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true); setMessage(''); setSubmitError('');
    try {
      await api.post(`/carpets/${id}/reviews`, { name: data.get('name'), rating, comment: data.get('comment') });
      setMessage('Thank you for sharing. Your review has been sent for moderation and will appear here once approved.');
      form.reset(); setRating(5);
    } catch (error) {
      setSubmitError(error.response?.data?.message || 'Your review could not be sent. Please try again.');
    } finally { setBusy(false); }
  }

  const average = reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;
  const visible = reviews.filter(review => filter === 'all' || review.rating === Number(filter)).sort((a, b) => {
    if (sort === 'highest') return b.rating - a.rating;
    if (sort === 'lowest') return a.rating - b.rating;
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });

  return <section className="reviews-section" aria-labelledby="reviews-title">
    <div className="section-heading"><div><p className="eyebrow">From the community</p><h2 className="display" id="reviews-title">Little details. Real opinions.</h2></div><button className="button button-outline" aria-expanded={formOpen} aria-controls="review-form" onClick={() => setFormOpen(open => !open)}>{formOpen ? 'Close review form' : 'Write a review'}</button></div>
    <p className="review-disclosure">Feedback on this rug, published after moderation. Reviews are not verified purchases.</p>
    {loading ? <p role="status" className="review-empty">Loading reviews…</p> : loadError ? <div className="review-empty" role="alert"><p>{loadError}</p><button className="button button-outline" onClick={() => setAttempt(value => value + 1)}>Retry reviews</button></div> : <div className="reviews-layout">
      <aside className="rating-summary" aria-label="Rating summary">
        <div className="rating-score">{reviews.length ? average.toFixed(1) : '—'}<span>/ 5</span></div>
        <Stars rating={average} />
        <p>{reviews.length ? `Based on ${reviews.length} published ${reviews.length === 1 ? 'review' : 'reviews'}` : 'No ratings yet'}</p>
        <div className="rating-distribution">{[5, 4, 3, 2, 1].map(stars => {
          const count = reviews.filter(review => review.rating === stars).length;
          return <div className="rating-row" key={stars}><span>{stars} <span aria-hidden="true">★</span></span><meter aria-label={`${stars} star reviews`} min="0" max={reviews.length || 1} value={count} /><span>{count}</span></div>;
        })}</div>
      </aside>
      <div className="review-feed">
        {reviews.length > 0 && <div className="review-toolbar"><label>Rating<select className="input" value={filter} onChange={event => setFilter(event.target.value)}><option value="all">All ratings</option>{[5, 4, 3, 2, 1].map(stars => <option key={stars} value={stars}>{stars} {stars === 1 ? 'star' : 'stars'}</option>)}</select></label><label>Sort reviews<select className="input" value={sort} onChange={event => setSort(event.target.value)}><option value="newest">Most recent</option><option value="highest">Highest rated</option><option value="lowest">Lowest rated</option></select></label></div>}
        {!reviews.length ? <div className="review-empty"><span className="review-empty-icon" aria-hidden="true">♡</span><h3>Every rug has a story.</h3><p>Be the first to share your thoughts on this one.</p></div> : !visible.length ? <p className="review-empty" role="status">No reviews with this rating yet. Try another rating.</p> : visible.map(review => <article className="review-card" key={review._id}>
          <div className="review-card-heading"><div className="review-author"><span className="review-avatar" aria-hidden="true">{review.name.slice(0, 1).toUpperCase()}</span><div><h3>{review.name}</h3><span className="review-published">Published review</span></div></div><Stars rating={review.rating} /></div>
          <p className="review-comment">{review.comment}</p>
          {review.createdAt && !Number.isNaN(Date.parse(review.createdAt)) && <time dateTime={review.createdAt}>{new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(review.createdAt))}</time>}
        </article>)}
      </div>
    </div>}
    {formOpen && <form id="review-form" className="review-form" onSubmit={submit} aria-labelledby="review-form-title">
      <div><p className="eyebrow">Your perspective matters</p><h3 id="review-form-title">How does it feel at home?</h3><p>Your display name and review will be public after approval. Please leave out contact information.</p></div>
      <fieldset disabled={busy} className="review-fields"><legend className="sr-only">Write a review</legend>
        <fieldset className="rating-picker"><legend>Your rating</legend><div>{[1, 2, 3, 4, 5].map(stars => <label key={stars} className={stars <= rating ? 'selected' : ''}><input type="radio" name="rating" value={stars} checked={rating === stars} onChange={() => setRating(stars)} aria-label={`${stars} ${stars === 1 ? 'star' : 'stars'}`} /><span aria-hidden="true">★</span></label>)}</div><span className="rating-description">{['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'][rating]}</span></fieldset>
        <label>Display name<input ref={nameInput} className="input" name="name" required maxLength="80" autoComplete="nickname" placeholder="The name shown with your review" /></label>
        <label>Your review<textarea className="input" name="comment" required maxLength="2000" rows="4" placeholder="Share your thoughts on the texture, colour or craftsmanship…" /></label>
        <button disabled={busy} className="button">{busy ? 'Submitting…' : 'Submit review'}</button>
      </fieldset>
      {message && <p className="review-feedback" role="status">{message}</p>}{submitError && <p className="text-danger" role="alert">{submitError}</p>}
    </form>}
  </section>;
}
