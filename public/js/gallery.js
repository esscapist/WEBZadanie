const { useState, useEffect, createElement } = React;

function Gallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/gallery')
      .then(r => r.json())
      .then(data => { setItems(data); setLoading(false); })
      .catch(e => { console.error(e); setLoading(false); });
  }, []);

  if (loading) return createElement('p', null, 'Загрузка галереи...');
  if (items.length === 0) return createElement('p', null, 'Галерея пуста.');

  return createElement('div', { className: 'gallery-grid' },
    items.map(item =>
      createElement('div', { key: item.id, className: 'gallery-item' },
        createElement('img', { src: item.image_url, alt: item.title }),
        createElement('p', null, item.title)
      )
    )
  );
}

const root = document.getElementById('gallery-root');
if (root) ReactDOM.createRoot(root).render(createElement(Gallery));