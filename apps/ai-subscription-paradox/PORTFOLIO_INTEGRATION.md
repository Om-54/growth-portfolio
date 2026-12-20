# Portfolio Integration Guide — The AI Subscription Paradox

Use this package to attach **The AI Subscription Paradox** to the main portfolio website (`https://om-54.github.io/`) at any time without modifying case-study internals.

---

## Project Card Metadata

- **Project Title:** `The AI Subscription Paradox`
- **Category:** `Growth Strategy · Monetization · Consumer Research`
- **Research Status:** `Secondary Research Conducted · Primary Validation Pending`
- **Short Description:**  
  An independent Growth case study exploring student AI adoption, willingness to pay and sustainable monetization strategies through consumer research, interactive product experiments and financial modelling.
- **Skills Demonstrated:**
  - Growth Research
  - Consumer Segmentation
  - Product Strategy
  - Experiment Design
  - Monetization Strategy
  - Business Modelling
  - Data Storytelling
- **Project Thumbnail:** `portfolio-integration/project-thumbnail.png` (`800×500`, also synced as SVG at `portfolio-integration/project-thumbnail.svg`)
- **CTA Label:** `Explore Case Study →`
- **Project Link:** `https://om-54.github.io/ai-subscription-paradox/`
- **GitHub Repository:** `https://github.com/Om-54/ai-subscription-paradox`

---

## Reusable HTML Project Card Snippet

```html
<article class="case-study-card">
  <a href="https://om-54.github.io/ai-subscription-paradox/" target="_blank" rel="noopener noreferrer">
    <img
      src="./assets/ai-subscription-paradox-thumbnail.png"
      alt="The AI Subscription Paradox interactive growth case study thumbnail showing 44% to 84% India student GenAI adoption"
      width="800"
      height="500"
      loading="lazy"
    />
  </a>
  <div class="case-study-body">
    <span class="case-study-category">Growth Strategy · Monetization · Consumer Research</span>
    <h3>The AI Subscription Paradox</h3>
    <p>
      An independent Growth case study exploring student AI adoption, willingness to pay and
      sustainable monetization strategies through consumer research, interactive product
      experiments and financial modelling.
    </p>
    <p class="case-study-status">Status: Secondary Research Conducted · Primary Validation Pending</p>
    <ul class="case-study-skills">
      <li>Growth Research</li>
      <li>Consumer Segmentation</li>
      <li>Product Strategy</li>
      <li>Experiment Design</li>
      <li>Monetization Strategy</li>
      <li>Business Modelling</li>
      <li>Data Storytelling</li>
    </ul>
    <a class="case-study-cta" href="https://om-54.github.io/ai-subscription-paradox/" target="_blank" rel="noopener noreferrer">
      Explore Case Study →
    </a>
  </div>
</article>
```

---

## Reusable React Card Component Snippet

```tsx
export function AiSubscriptionParadoxCard({ thumbnailSrc }: { thumbnailSrc: string }) {
  return (
    <article>
      <img
        src={thumbnailSrc}
        alt="The AI Subscription Paradox interactive growth case study thumbnail"
        width={800}
        height={500}
      />
      <p>Growth Strategy · Monetization · Consumer Research</p>
      <h3>The AI Subscription Paradox</h3>
      <p>
        An independent Growth case study exploring student AI adoption, willingness to pay and
        sustainable monetization strategies through consumer research, interactive product
        experiments and financial modelling.
      </p>
      <p>Secondary Research Conducted · Primary Validation Pending</p>
      <a href="https://om-54.github.io/ai-subscription-paradox/">Explore Case Study →</a>
    </article>
  );
}
```
