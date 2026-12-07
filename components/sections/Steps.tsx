import { STEPS } from "@/lib/content";

export function Steps() {
  return (
    <section className="section steps-sec" id="how-it-works" aria-labelledby="steps-title">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow eyebrow--prompt" data-reveal>
            How it works
          </p>
          <h2 id="steps-title" className="h2" data-split>
            From sign-up to first job
            <br />
            <span>in three steps.</span>
          </h2>
        </div>

        <div className="steps-wrap" data-steps>
          <div className="steps__track" aria-hidden="true">
            <div className="steps__fill" data-steps-fill />
          </div>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="step" data-step>
                <span className="step__node" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="step__card" data-spotlight>
                  <span className="step__big" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <p className="step__meta">{s.meta}</p>
                  <h3 className="step__title">{s.title}</h3>
                  <p className="step__body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
