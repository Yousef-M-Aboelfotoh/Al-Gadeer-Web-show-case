import { useState, useEffect } from 'react';
import Navbar    from './components/Navbar';
import Hero      from './components/Hero';
import About     from './components/About';
import Products  from './components/Products';
import Footer    from './components/Footer';

export default function App() {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    fetch('/data.json')
      .then((res) => {
        if (!res.ok) throw new Error('فشل تحميل البيانات');
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center gap-6">
        {/* Spinner */}
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-gold/20" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-gold animate-spin" />
          <div className="absolute inset-3 rounded-full border-2 border-transparent border-t-gold/50 animate-spin"
               style={{ animationDirection: 'reverse', animationDuration: '0.8s' }} />
        </div>
        <p className="gradient-text text-xl font-bold">جاري التحميل...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center text-center px-4">
        <div className="glass rounded-3xl p-10 border border-red-500/20 max-w-md">
          <p className="text-red-400 text-lg font-bold mb-2">حدث خطأ!</p>
          <p className="text-gray-500 text-sm">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2 rounded-xl border border-gold/30 text-gold text-sm
                       hover:bg-gold/10 transition-all"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  const { company, products } = data;

  return (
    <div className="min-h-screen bg-dark-900 antialiased">
      <Navbar   companyName={company.name} />
      <Hero     company={company} />
      <About    company={company} />
      <Products products={products} />
      <Footer   company={company} />
    </div>
  );
}
