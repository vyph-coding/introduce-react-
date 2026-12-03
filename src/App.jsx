import { useEffect, useState } from 'react';
import {
  AppleSticker,
  CloverFlowerDoodle,
  HeartDoodle,
  RibbonFlowerDoodle,
  SparkleDoodle,
} from './components/Doodles';
import { categories, profile, projects } from './data/portfolioData';

function SlideTopBar({ activeCategory, onSelectCategory, showAllOption = false }) {
  const displayCats = showAllOption
    ? categories
    : categories.filter((cat) => cat.id !== 'all');

  return (
    <div className="slide-topbar">
      <div className="slide-brand-mark">
        <span className="slide-brand-bar" />
        <span className="slide-brand-text">
          HỒ SƠ
          <br />
          THIẾT KẾ
        </span>
      </div>

      <nav className="slide-categories" aria-label="Danh mục thiết kế">
        {displayCats.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`slide-cat-btn ${activeCategory === cat.id ? 'is-active' : ''}`}
            onClick={() => onSelectCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedField, setCopiedField] = useState('');

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((item) => item.category === activeCategory);

  const handleCategoryJump = (categoryId) => {
    setActiveCategory(categoryId);
    const worksSection = document.getElementById('du-an');
    if (worksSection) {
      worksSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = async (text, fieldLabel) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldLabel);
      setTimeout(() => setCopiedField(''), 2200);
    } catch {
      setCopiedField('');
    }
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="gallery-shell">
      {/* Editorial Corner Micro-Labels */}
      <div className="corner-label corner-tl">
        LUÔN
        <br />
        SÁNG TẠO
      </div>
      <div className="corner-label corner-tr">
        LUÔN
        <br />
        VUI VẺ
      </div>
      <div className="corner-label corner-bl">
        *<br />
        KHÔNG NGỪNG
        <br />
        PHÁT TRIỂN
      </div>
      <div className="corner-label corner-br">
        GIỮ VỮNG
        <br />
        ĐAM MÊ
      </div>

      {/* Floating Pill Navigation */}
      <header className="floating-nav">
        <nav className="floating-nav-inner" aria-label="Điều hướng hồ sơ">
          <a href="#ve-toi">Về Tôi</a>
          <a href="#phan-01">Phần 01</a>
          <a href="#du-an">Dự Án</a>
          <a href="#lien-he">Liên Hệ</a>
        </nav>
      </header>

      {/* Main Editorial Slide Deck */}
      <main className="slides-stack">
        {/* ================= SLIDE 1: VỀ TÔI ================= */}
        <section id="ve-toi" className="slide-card">
          <div>
            <div className="about-header">
              <h1 className="about-title">Về Tôi</h1>
              <p className="about-tagline">
                {profile.taglineLine1}
                <br />
                {profile.taglineLine2}
              </p>
            </div>

            <div className="about-grid">
              <div className="portrait-stage">
                <HeartDoodle className="portrait-heart" />
                <CloverFlowerDoodle className="portrait-clover" />
                <div className="portrait-frame">
                  <img
                    src={profile.avatar}
                    alt={`Chân dung ${profile.fullName}`}
                    className="portrait-img"
                  />
                </div>
                <span className="portrait-badge">DESIGNER</span>
              </div>

              <div className="about-content">
                <div className="about-meta-line">
                  <span className="about-handle">{profile.handle}</span>
                  <span>{profile.birthDate}</span>
                  <span>Nơi sống: {profile.location}</span>
                  <span>{profile.education}</span>
                </div>

                <p className="about-bio">{profile.bio}</p>

                <div className="exp-list">
                  {profile.experiences.map((exp) => (
                    <article key={exp.company} className="exp-item">
                      <h3>
                        <span>{exp.company}</span>
                        <span className="exp-divider">|</span>
                        <span>{exp.role}</span>
                        <span className="exp-divider">|</span>
                        <span className="exp-period">{exp.period}</span>
                      </h3>
                      <p>{exp.summary}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="slide-footer">
            <span className="slide-year">{profile.yearRange}</span>
            <SparkleDoodle className="sparkle-mark" />
          </div>
        </section>

        {/* ================= SLIDE 2: PHẦN 01 — THIẾT KẾ POSTER ================= */}
        <section id="phan-01" className="slide-card">
          <SlideTopBar
            activeCategory={activeCategory}
            onSelectCategory={handleCategoryJump}
          />

          <div className="part-centerpiece">
            <div className="part-number">Phần 01</div>

            <div className="part-collage" aria-label="Thiết Kế Áp Phích Poster">
              <RibbonFlowerDoodle className="collage-ribbon" />
              <div className="collage-tile collage-tile-top">
                <span className="collage-green-text">ÁP</span>
              </div>
              <span className="collage-sub-label">Thiết Kế</span>
              <AppleSticker className="collage-apple" />
              <div className="collage-tile collage-tile-bottom">
                <span className="collage-green-text">PHÍCH</span>
              </div>
            </div>

            <div className="part-subtitle">
              <span>Thiết Kế</span>
              <span>Poster</span>
            </div>
          </div>

          <div className="slide-footer">
            <span className="slide-year">{profile.yearRange}</span>
            <SparkleDoodle className="sparkle-mark" />
          </div>
        </section>

        {/* ================= SLIDE 3: DỰ ÁN TIÊU BIỂU ================= */}
        <section id="du-an" className="slide-card">
          <div>
            <SlideTopBar
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              showAllOption
            />

            <div className="works-heading-row">
              <h2 className="works-heading">Dự Án Tiêu Biểu</h2>
              <span className="works-count">
                {String(filteredProjects.length).padStart(2, '0')} Tác Phẩm
              </span>
            </div>

            <div className="works-grid">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="work-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="work-thumb-wrap">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="work-thumb"
                    />
                    <span className="work-tag">{project.categoryLabel}</span>
                  </div>
                  <div className="work-body">
                    <div className="work-title-row">
                      <h3 className="work-title">{project.title}</h3>
                      <span className="work-year">{project.year}</span>
                    </div>
                    <p className="work-desc">{project.summary}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="slide-footer">
            <span className="slide-year">{profile.yearRange}</span>
            <SparkleDoodle className="sparkle-mark" />
          </div>
        </section>

        {/* ================= SLIDE 4: CẢM ƠN & LIÊN HỆ ================= */}
        <section id="lien-he" className="slide-card contact-slide">
          <SlideTopBar
            activeCategory={activeCategory}
            onSelectCategory={handleCategoryJump}
          />

          <div className="contact-stage">
            {/* Left info column */}
            <div className="contact-left">
              <div className="quote-block">
                <span className="quote-mark">“</span>
                <p className="quote-name">
                  TÔI LÀ
                  <br />
                  {profile.fullName}
                  <span className="quote-mark"> ”</span>
                </p>
              </div>

              <div className="contact-role-block">
                <div className="role-label">
                  Vị trí ứng tuyển:
                  <strong>{profile.targetRole}</strong>
                </div>

                <div className="contact-details">
                  <span className="contact-details-bar" />
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => handleCopy(profile.phone, 'số điện thoại')}
                    title="Nhấn để sao chép số điện thoại"
                  >
                    SĐT: {profile.phone}
                  </button>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => handleCopy(profile.email, 'email')}
                    title="Nhấn để sao chép email"
                  >
                    Email: {profile.email}
                  </button>
                  {copiedField && (
                    <span className="copy-toast">
                      ✓ Đã sao chép {copiedField}!
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Center Retro Pink TV Collage */}
            <div className="tv-collage-center">
              <div className="polaroid polaroid-left">
                <img src="/images/work-poster.jpg" alt="Tác phẩm poster" />
              </div>
              <div className="polaroid polaroid-center">
                <img src={profile.avatar} alt={profile.fullName} />
              </div>
              <div className="sticky-note">
                Chúc bạn luôn
                <br />
                vui vẻ!
              </div>

              <div className="tv-visual-wrap">
                <img
                  src="/images/retro-tv.jpg"
                  alt="Tivi hồng phong cách cổ điển cùng cây xương rồng"
                  className="tv-illustration"
                />
                <div className="tv-screen-overlay">
                  <h2 className="tv-screen-title">Cảm Ơn</h2>
                  <p className="tv-screen-sub">Cảm ơn bạn đã xem</p>
                </div>
              </div>
            </div>

            {/* Right stamp & vertical note */}
            <div className="contact-right">
              <span className="vertical-note">Không Ngừng Khám Phá</span>

              <div className="stamp-group">
                <span className="stamp-chip">MONG ĐƯỢC</span>
                <span className="stamp-chip stamp-chip-offset">ĐỒNG HÀNH</span>
              </div>

              <div className="looking-forward">
                <span>Rất Mong Được</span>
                <span>Gia Nhập Đội Ngũ</span>
              </div>

              <span className="contact-bottom-year">{profile.yearRange}</span>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Pill Badge */}
      <footer className="gallery-bottom-badge">
        <div className="handle-pill">
          <span className="handle-pill-dot" />
          <span>Hồ Sơ Thiết Kế | {profile.brandHandle}</span>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-image-wrap">
              <img src={selectedProject.image} alt={selectedProject.title} />
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Đóng chi tiết dự án"
                onClick={() => setSelectedProject(null)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="modal-meta">
                <span className="modal-cat-pill">
                  {selectedProject.categoryLabel}
                </span>
                <span>Khách hàng: {selectedProject.client}</span>
                <span>•</span>
                <span>{selectedProject.year}</span>
              </div>
              <h3 className="modal-title">{selectedProject.title}</h3>
              <p className="modal-summary">{selectedProject.summary}</p>
              <div className="modal-footer-grid">
                <div className="tool-chips">
                  {selectedProject.tools.map((tool) => (
                    <span key={tool} className="tool-chip">
                      {tool}
                    </span>
                  ))}
                </div>
                <div className="color-swatches" aria-label="Bảng màu dự án">
                  {selectedProject.colors.map((hex) => (
                    <span
                      key={hex}
                      className="swatch"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
