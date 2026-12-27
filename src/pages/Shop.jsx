import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../data/products';

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'MacOS', value: 'macos' },
  { label: 'Windows', value: 'windows' },
  { label: 'Student', value: 'student' },
  { label: 'Gaming', value: 'gaming' },
  { label: 'Ultrabook', value: 'ultrabook' },
  { label: 'Business', value: 'business' }
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const { key: locationKey } = useLocation();
  const allProducts = getProducts();

  const initialCategory = searchParams.get('category') || 'all';
  const searchTerm = searchParams.get('search')?.trim() || '';

  const [topFilter, setTopFilter] = useState(initialCategory);
  const [sidebarCategories, setSidebarCategories] = useState([]);
  const [priceFilter, setPriceFilter] = useState('any');
  const [sort, setSort] = useState('featured');

  // Every new category link or search starts fresh, so old filters can't hide results
  useEffect(() => {
    setTopFilter(initialCategory);
    setSidebarCategories([]);
    setPriceFilter('any');
  }, [initialCategory, locationKey]);

  function toggleSidebarCategory(value) {
    setSidebarCategories((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  const filtered = useMemo(() => {
    const searchWords = searchTerm.toLowerCase().split(/\s+/).filter(Boolean);
    let list = allProducts.filter((p) => {
      const categories = p.categories || [];
      const matchesTop = topFilter === 'all' || categories.includes(topFilter);
      const matchesSidebar = sidebarCategories.length === 0 || sidebarCategories.some((c) => categories.includes(c));
      const matchesPrice =
        priceFilter === 'under699' ? p.price <= 699 :
        priceFilter === 'under1299' ? p.price <= 1299 :
        priceFilter === 'over1699' ? p.price >= 1699 :
        true;
      const searchable = [p.name, p.brand, ...categories, 'laptops'].join(' ').toLowerCase();
      const matchesSearch = searchWords.every((word) => searchable.includes(word));
      return matchesTop && matchesSidebar && matchesPrice && matchesSearch;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);

    return list;
  }, [allProducts, topFilter, sidebarCategories, priceFilter, sort, searchTerm]);

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <h1>All Laptops &amp; MacBooks</h1>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="filter-bar">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                className={`filter-btn${topFilter === f.value ? ' active' : ''}`}
                onClick={() => setTopFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="shop-layout">
            <aside className="shop-sidebar">
              <div className="sidebar-group">
                <h4>Category</h4>
                <label className="sidebar-option">
                  <input type="checkbox" checked={sidebarCategories.includes('macos')} onChange={() => toggleSidebarCategory('macos')} /> MacOS
                </label>
                <label className="sidebar-option">
                  <input type="checkbox" checked={sidebarCategories.includes('windows')} onChange={() => toggleSidebarCategory('windows')} /> Windows
                </label>
                <label className="sidebar-option">
                  <input type="checkbox" checked={sidebarCategories.includes('student')} onChange={() => toggleSidebarCategory('student')} /> Student
                </label>
                <label className="sidebar-option">
                  <input type="checkbox" checked={sidebarCategories.includes('gaming')} onChange={() => toggleSidebarCategory('gaming')} /> Gaming
                </label>
                <label className="sidebar-option">
                  <input type="checkbox" checked={sidebarCategories.includes('ultrabook')} onChange={() => toggleSidebarCategory('ultrabook')} /> Ultrabook
                </label>
                <label className="sidebar-option">
                  <input type="checkbox" checked={sidebarCategories.includes('business')} onChange={() => toggleSidebarCategory('business')} /> Business
                </label>
              </div>
              <div className="sidebar-group">
                <h4>Price Range</h4>
                <label className="sidebar-option">
                  <input type="radio" name="priceRange" checked={priceFilter === 'any'} onChange={() => setPriceFilter('any')} /> Any Price
                </label>
                <label className="sidebar-option">
                  <input type="radio" name="priceRange" checked={priceFilter === 'under699'} onChange={() => setPriceFilter('under699')} /> Under $699
                </label>
                <label className="sidebar-option">
                  <input type="radio" name="priceRange" checked={priceFilter === 'under1299'} onChange={() => setPriceFilter('under1299')} /> Under $1,299
                </label>
                <label className="sidebar-option">
                  <input type="radio" name="priceRange" checked={priceFilter === 'over1699'} onChange={() => setPriceFilter('over1699')} /> Over $1,699
                </label>
              </div>
            </aside>

            <div>
              <div className="shop-toolbar">
                <span className="shop-count">{filtered.length} product{filtered.length === 1 ? '' : 's'} found</span>
                <div className="shop-sort">
                  <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              <div className="menu-grid">
                {filtered.length ? (
                  filtered.map((p) => <ProductCard key={p.id} product={p} />)
                ) : (
                  <div className="shop-empty">No products match your filters. Try adjusting them.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
