import { useEffect, useState } from 'react';
import { whatsappLink } from './contact';
import { categories, products, type Product } from './kit';
import { withBase } from './paths';
import { SiteFrame } from './SiteFrame';
import { Art, Band } from './ui';

type List = Record<string, number>;
const KEY = 'dreamverse-kit-list';

function readList(): List {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? '{}');
    if (!saved || typeof saved !== 'object') return {};
    return Object.fromEntries(
      Object.entries(saved).filter(([slug, count]) => products.some((p) => p.slug === slug) && Number.isInteger(count) && count > 0),
    );
  } catch {
    return {};
  }
}

/** The visitor's list, kept in their own browser until the tab closes. */
function useList() {
  const [list, setList] = useState(readList);
  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(list));
    } catch {
      // Storage can be blocked; the list still works on this page.
    }
  }, [list]);
  const change = (slug: string, by: number) =>
    setList((current) => {
      const next = { ...current, [slug]: Math.max(0, (current[slug] ?? 0) + by) };
      if (!next[slug]) delete next[slug];
      return next;
    });
  return { list, change };
}

type ListProps = ReturnType<typeof useList>;

function AddButton({ product, list, change }: ListProps & { product: Product }) {
  const count = list[product.slug] ?? 0;
  return (
    <button
      type="button"
      className="button button-quiet"
      onClick={() => change(product.slug, 1)}
      aria-label={`Add ${product.name} to your list${count ? `, ${count} added` : ''}`}
    >
      {count ? `On your list: ${count}` : 'Add to list'}
    </button>
  );
}

function QuoteBand({ list, change }: ListProps) {
  const chosen = products.filter((product) => list[product.slug]);
  const message = `Hello Dreamverse, please quote for:\n${chosen.map((p) => `${list[p.slug]} x ${p.name}`).join('\n')}`;
  return (
    <Band tone="ink" id="list">
      <div className="split">
        <div className="prose">
          <h2>Your list</h2>
          <p>Add what you need and send it to us. We reply with price, delivery and what else you might need to get started.</p>
        </div>
        <div aria-live="polite">
          {chosen.length === 0 ? (
            <p>Nothing here yet. You can also <a href={whatsappLink('Hello Dreamverse, I am looking for ')}>ask us for something else</a>.</p>
          ) : (
            <>
              <ul className="quote-list">
                {chosen.map((product) => (
                  <li key={product.slug}>
                    <span>{product.name}</span>
                    <span className="quantity">
                      <button type="button" onClick={() => change(product.slug, -1)} aria-label={`One fewer ${product.name}`}>−</button>
                      <span>{list[product.slug]}</span>
                      <button type="button" onClick={() => change(product.slug, 1)} aria-label={`One more ${product.name}`}>+</button>
                    </span>
                  </li>
                ))}
              </ul>
              <p><a className="button" href={whatsappLink(message)}>Ask for a quote on WhatsApp</a></p>
            </>
          )}
        </div>
      </div>
    </Band>
  );
}

export function KitPage() {
  const store = useList();
  const [filter, setFilter] = useState<string>('All');
  const total = Object.values(store.list).reduce((sum, count) => sum + count, 0);
  const shown = products.filter((product) => filter === 'All' || product.category === filter);
  return (
    <SiteFrame theme="ai">
      <section className="hero">
        <div className="wrap hero-copy">
          <div>
            <a className="crumb" href={withBase('/ai')}>AI Solutions</a>
            <h1>Classroom kit</h1>
          </div>
          <div className="hero-side">
            <p>Boards, sensors, robots and printers for classrooms, clubs and curious people at home. We are still setting up supply, so items are ordered on request.</p>
            <div className="actions"><a className="text-link" href="#list">Your list ({total})</a></div>
          </div>
        </div>
      </section>
      <Band>
        <div className="filters" role="group" aria-label="Filter by type">
          {['All', ...categories].map((name) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
          ))}
        </div>
        <div className="products">
          {shown.map((product) => (
            <article key={product.slug} className="product">
              <a className="product-photo" href={withBase(`/ai/kit/${product.slug}`)} aria-hidden="true" tabIndex={-1}>
                <Art name={product.photo} alt="" sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 380px" />
              </a>
              <h2><a href={withBase(`/ai/kit/${product.slug}`)}>{product.name}</a></h2>
              <p>{product.summary}</p>
              <p className="price">{product.price ?? 'Price on request'}</p>
              <AddButton product={product} {...store} />
            </article>
          ))}
        </div>
        <p className="small photo-note">Photos show the type of product and may differ from what is supplied. Photo credits are on each product page. Product names belong to their makers; Dreamverse is not affiliated with them.</p>
      </Band>
      <QuoteBand {...store} />
    </SiteFrame>
  );
}

export function ProductPage({ product }: { product: Product }) {
  const store = useList();
  return (
    <SiteFrame theme="ai">
      <Band>
        <a className="crumb" href={withBase('/ai/kit')}>All kit</a>
        <div className="split split-art product-page">
          <div className="product-photo">
            <Art name={product.photo} alt={product.photoAlt} sizes="(max-width: 780px) 100vw, 560px" priority />
          </div>
          <div>
            <h1>{product.name}</h1>
            <div className="prose lead"><p>{product.summary}</p></div>
            <dl className="rows rows-wide">
              {product.details.map((detail, i) => (
                <div key={detail}><dt>{['How it works', 'Who it suits', 'Good to know'][i]}</dt><dd>{detail}</dd></div>
              ))}
              <div><dt>Price</dt><dd>{product.price ?? 'On request'}</dd></div>
            </dl>
            <div className="actions">
              <AddButton product={product} {...store} />
              <a className="text-link" href={withBase('/ai/kit')}>Keep browsing</a>
            </div>
          </div>
        </div>
        <p className="small photo-note">
          Photo: <a href={product.credit.url}>{product.credit.by}, {product.credit.licence}</a>, resized. The item supplied may look different.
        </p>
      </Band>
      <QuoteBand {...store} />
    </SiteFrame>
  );
}
