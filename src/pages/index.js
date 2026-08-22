import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const products = [
  {
    title: 'DocketFlow',
    description: 'Onsite workflow automation for boutique survey firms.',
    href: '/docketflow/',
  },
  {
    title: 'Wattline',
    description: 'AI-powered energy analytics for manufacturing.',
    href: '/wattline/',
  },
  {
    title: 'Resona',
    description: 'AI-powered consumer reviews platform for travel & leisure.',
    href: '/resona/',
  },
  {
    title: 'Kayeli',
    description: 'AI customer-service agent for travel & leisure.',
    href: '/kayeli/',
  },
];

export default function Home() {
  return (
    <Layout
      title="Cuebit Systems Docs"
      description="Documentation for DocketFlow, Wattline, Resona, and Kayeli">
      <header className={styles.heroBanner}>
        <div className="container">
          <h1 className={styles.heroTitle}>Cuebit Systems Documentation</h1>
          <p className={styles.heroSubtitle}>
            Pick a product to get started.
          </p>
        </div>
      </header>
      <main>
        <div className="container">
          <div className={styles.grid}>
            {products.map((p) => (
              <Link key={p.title} to={p.href} className={styles.card}>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <span className={styles.cardLink}>View docs →</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
