"use client";

import React, { useState } from "react";

export default function Home() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  function toggle(name: string) {
    setOpen((p) => ({ ...p, [name]: !p[name] }));
  }

  const pageWrapper: React.CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0d1629 100%)',
    color: '#e6eef8',
    fontFamily: 'Arial, Helvetica, sans-serif',
  };

  const headerStyle: React.CSSProperties = {
    background: 'linear-gradient(90deg, rgba(20,30,60,0.95) 0%, rgba(30,40,80,0.95) 100%)',
    borderBottom: '2px solid rgba(100,200,255,0.3)',
    padding: '24px 32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backdropFilter: 'blur(10px)',
  };

  const logoStyle: React.CSSProperties = {
    fontSize: '28px',
    fontWeight: 800,
    color: '#64c8ff',
    textShadow: '0 0 20px rgba(100,200,255,0.5)',
    margin: 0,
  };

  const navStyle: React.CSSProperties = {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
  };

  const navLinkStyle: React.CSSProperties = {
    color: '#a8d8ff',
    textDecoration: 'none',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'color 0.3s ease',
  };

  const mainContent: React.CSSProperties = {
    flex: 1,
    padding: '60px 32px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  };

  const heroSection: React.CSSProperties = {
    textAlign: 'center',
    marginBottom: '60px',
  };

  const heroTitle: React.CSSProperties = {
    margin: 0,
    fontSize: '54px',
    fontWeight: 900,
    background: 'linear-gradient(135deg, #64c8ff 0%, #ff6ec7 50%, #64c8ff 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    textShadow: '0 0 30px rgba(100,200,255,0.3)',
  };

  const heroSubtitle: React.CSSProperties = {
    margin: '16px 0 0 0',
    fontSize: '18px',
    color: '#b8d4f8',
    maxWidth: '600px',
    lineHeight: 1.6,
  };

  const cardGrid: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
    width: '100%',
    maxWidth: '1200px',
    marginBottom: '60px',
  };

  const card: React.CSSProperties = {
    background: 'linear-gradient(135deg, rgba(50,80,150,0.2) 0%, rgba(80,120,200,0.1) 100%)',
    border: '1px solid rgba(100,200,255,0.3)',
    borderRadius: '16px',
    padding: '24px',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  };

  const avatar: React.CSSProperties = {
    width: '120px',
    height: '120px',
    objectFit: 'cover',
    borderRadius: '12px',
    marginBottom: '16px',
    border: '2px solid rgba(100,200,255,0.5)',
  };

  const nameStyle: React.CSSProperties = {
    margin: 0,
    fontSize: '22px',
    color: '#64c8ff',
    fontWeight: 700,
  };

  const roleStyle: React.CSSProperties = {
    margin: '8px 0',
    color: '#a8d4ff',
    fontSize: '14px',
    fontWeight: 600,
  };

  const bioStyle: React.CSSProperties = {
    margin: '12px 0',
    color: '#c8d7ee',
    fontSize: '14px',
    lineHeight: 1.5,
  };

  const storyButton: React.CSSProperties = {
    background: 'linear-gradient(135deg, #64c8ff 0%, #4aa8e6 100%)',
    border: 'none',
    color: '#0a0e27',
    padding: '10px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 600,
    marginTop: '12px',
    transition: 'all 0.3s ease',
  };

  const storyBox: React.CSSProperties = {
    marginTop: '16px',
    background: 'rgba(100,200,255,0.1)',
    padding: '14px',
    borderRadius: '10px',
    border: '1px solid rgba(100,200,255,0.2)',
    color: '#dbe9ff',
    fontSize: '14px',
    lineHeight: 1.6,
  };

  const characters = [
    {
      name: 'Ichigo Kurosaki',
      role: 'Shinigami / Substitute Soul Reaper',
      bio: 'Brave teen who gains Soul Reaper powers to protect his friends and fight Hollows.',
      img: './OIP.webpшсршпщ.webp',
      story:
        'Итиго — обычный школьник, который неожиданно получает силы Жнеца Душ и бросается защищать близких. По мере сюжета он учится контролировать свою силу, сталкивается с опаснейшими противниками и исследует свою связь с миром духов и собственным прошлым.',
    },
    {
      name: 'Rukia Kuchiki',
      role: 'Shinigami',
      bio: 'Calm and strong Soul Reaper who first gives Ichigo his powers.',
      img: './artiniste-rukia-kuchiki.jpg',
      story:
        'Рукья — ответственная и стойкая Жнец Душ, которая передала Итиго свои силы, чтобы спасти его семью. Её путь включает в себя столкновение с клановыми обязанностями, сражения ради справедливости и глубокую дружбу с Итиго.',
    },
    {
      name: 'Byakuya Kuchiki',
      role: 'Captain, 6th Division',
      bio: 'A noble captain with powerful zanpakutô and mastery of Senbonzakura.',
      img: './R.jpg',
      story:
        'Бякуя — холодный и благородный капитан, чья честь часто ставит его в конфликт с личными чувствами. Его мастерство и стратегия делают его одним из сильнейших сторонников порядка в Сокуе.',
    },
    {
      name: 'Ulquiorra Cifer',
      role: 'Espada (Arrancar)',
      bio: 'A cold, analytical Espada with immense power and nihilistic outlook.',
      img: './OIP.webp',
      story:
        'Улькиорра — таинственный и безэмоциональный Эспада, представляющий собой одну из центральных угроз во время арки Акультуры. Его взгляды на пустоту и человеческие чувства приводят к философским противостояниям с Итиго.',
    },
  ];

  const footerStyle: React.CSSProperties = {
    background: 'linear-gradient(90deg, rgba(20,30,60,0.95) 0%, rgba(30,40,80,0.95) 100%)',
    borderTop: '2px solid rgba(100,200,255,0.3)',
    padding: '32px',
    textAlign: 'center',
    color: '#a8d8ff',
    fontSize: '14px',
  };

  return (
    <div style={pageWrapper}>
      <header style={headerStyle}>
        <h1 style={logoStyle}>⚔️ BLEACH</h1>
        <nav style={navStyle}>
          <a style={navLinkStyle} href="#characters">Персонажи</a>
          <a style={navLinkStyle} href="#about">О сайте</a>
        </nav>
      </header>

      <main style={mainContent}>
        <section style={heroSection}>
          <h2 style={heroTitle}>Легенды Сокуе</h2>
          <p style={heroSubtitle}>
            Встречайте главных героев аниме Bleach — мастеров Занпакто и защитников обоих миров
          </p>
        </section>

        <section style={cardGrid} id="characters">
          {characters.map((c) => (
            <article key={c.name} style={card}>
              <img src={c.img} alt={c.name} style={avatar} />
              <h3 style={nameStyle}>{c.name}</h3>
              <div style={roleStyle}>{c.role}</div>
              <p style={bioStyle}>{c.bio}</p>
              <button
                onClick={() => toggle(c.name)}
                style={storyButton}
              >
                {open[c.name] ? '✖ Скрыть историю' : '📖 Читать историю'}
              </button>

              {open[c.name] && (
                <div style={storyBox} role="region" aria-label={`${c.name} история`}>
                  <p style={{ margin: 0 }}>{c.story}</p>
                </div>
              )}
            </article>
          ))}
        </section>
      </main>

      <footer style={footerStyle}>
        <p style={{ margin: 0 }}>
          © 2025 BLEACH Fan Site • Создано с ❤️ на Next.js • Все права на Bleach © Tite Kubo
        </p>
      </footer>
    </div>
  );
}
