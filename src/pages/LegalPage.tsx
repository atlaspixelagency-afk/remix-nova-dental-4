import { useEffect, useRef } from 'react';
import { initLegalPageAnimations } from '../animations/serviceAnimations';
import type { LegalPageContent } from '../data/siteData';

interface LegalPageProps {
  content: LegalPageContent;
}

export function LegalPage({ content }: LegalPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;
    return initLegalPageAnimations(rootEl);
  }, [content.titleFirst, content.titleSecond]);

  return (
    <div ref={rootRef}>
      <section data-s-hero="" className="l-hero">
        <div className="page-padding">
          <div className="container">
            <div className="wrap l-hero__wrap">
              <div data-s-hero="heading" className="heading t-hero__heading">
                <h1 data-s-hero="title" className="text-display">
                  {content.titleFirst}{' '}
                  <br />
                  <span className="text-display-serif">{content.titleSecond}</span>
                </h1>
                <div className="t-hero__heading-subtitle">
                  <p data-s-hero="cta-text" className="text-b1--medium mob-b1--book">
                    {content.updatedAt}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="l-body">
        <div className="page-padding">
          <div className="container">
            <div className="wrap l-body__wrap">
              {content.sections.map((section) => (
                <div key={section.caption} className="l-body__box">
                  <div className="l-body__caption">
                    <div className="l-body__caption-dot" />
                    <p className="text-b2--medium">{section.caption}</p>
                  </div>
                  <div className="l-body__right">
                    <div className="heading l-body__heading">
                      <h2 className="h2-grotesk l-body__title">
                        {section.headingLines.map((line, lineIdx) => (
                          <span key={line}>
                            {line}
                            {lineIdx < section.headingLines.length - 1 && <br />}
                          </span>
                        ))}
                      </h2>
                    </div>
                    <div className="l-body__text">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx} className="text-b1--book">
                          {paragraph.parts.map((part, partIdx) =>
                            part.href ? (
                              <a key={partIdx} href={part.href} className="l-body__link">
                                {part.text}
                              </a>
                            ) : (
                              <span key={partIdx}>{part.text}</span>
                            )
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
