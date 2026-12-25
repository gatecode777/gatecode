// @ts-nocheck
'use client';

import { useState, useEffect } from 'react';
import './ProjectCards.css';
import ComingSoon from '@/components/frontend/ComingSoon/ComingSoon';

const PER_PAGE = 3;

function ProjectCards({ projects, categories, activeCategory, setActiveCategory, isLoading }) {
  const [page, setPage] = useState(1);

  // Reset to page 1 whenever category changes
  useEffect(() => { setPage(1); }, [activeCategory?._id]);

  const isEmpty     = !projects || projects.length === 0;
  const totalPages  = isEmpty ? 1 : Math.max(1, Math.ceil(projects.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pageItems   = isEmpty ? [] : projects.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  return (
    <section className="project-cards">
      <div className="project-cards__container">

        {/* No projects → Coming Soon */}
        {isLoading ? (
          <div className="project-cards__grid">
            {Array.from({ length: 3 }).map((_, index) => (
              <article key={index} className="project-card project-card--skeleton">
                <div className="project-card__image-wrapper">
                  <div className="project-card__skeleton project-card__skeleton--image" />
                </div>
                <div className="project-card__content">
                  <div className="project-card__skeleton project-card__skeleton--title" />
                  <div className="project-card__skeleton project-card__skeleton--text" />
                  <div className="project-card__skeleton project-card__skeleton--text project-card__skeleton--text-short" />
                  <div className="project-card__skeleton project-card__skeleton--button" />
                </div>
              </article>
            ))}
          </div>
        ) : isEmpty ? (
          <ComingSoon category={activeCategory?.name} />
        ) : (
          <div className="project-cards__grid">
            {pageItems.map((project) => {
              const isDamru = project.title?.toLowerCase().includes('damru');
              const activeButtons = (project.buttons || [])
                .filter(b => b.isActive)
                .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

              return (
                <article key={project._id} className="project-card">
                  <div className="project-card__image-wrapper">
                    <img src={project.thumbnail} alt={`${project.title} - Gatecode Technologies Client Showcase`} title={`${project.title} - Gatecode Technologies Client Showcase`} className="project-card__image" />
                  </div>
                  <div className="project-card__content">
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__description">{project.description}</p>
                    {activeButtons.length > 0
                      ? activeButtons.map((btn, idx) => {
                          const targetUrl = isDamru ? 'https://damrurestro.com/' : btn.url;
                          return (
                            <button
                              key={btn._id || idx}
                              className="project-card__button"
                              onClick={() => {
                                const finalUrl = targetUrl || '#';
                                if (finalUrl && finalUrl !== '#') {
                                  window.open(finalUrl, '_blank');
                                }
                              }}
                            >
                              {btn.label || 'Visit Website'}
                            </button>
                          );
                        })
                      : <button
                          className="project-card__button"
                          onClick={() => window.open('https://damrurestro.com/', '_blank')}
                        >
                          Visit Website
                        </button>
                    }
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination — only when more than 1 page of projects exist */}
        {!isEmpty && totalPages > 1 && (
          <div className="project-cards__pagination">
            <div className="project-cards__pagination-wrapper">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(num => (
                <button
                  key={num}
                  className={`project-cards__page-btn ${currentPage === num ? 'project-cards__page-btn--active' : ''}`}
                  onClick={() => setPage(num)}
                  aria-label={`Page ${num}`}
                  aria-current={currentPage === num ? 'page' : undefined}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default ProjectCards;
