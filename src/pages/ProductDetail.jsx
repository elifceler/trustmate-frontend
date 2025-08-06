import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const ProductDetail = () => {
  const { productName, sellerName } = useParams();
  const [info, setInfo] = useState(null);
  const [comparison, setComparison] = useState(null);

  /* ───────── Fetch analiz verisi ───────── */
  useEffect(() => {
    fetch(`https://trustmate-backend-api.onrender.com/analyze/${sellerName}`)
      .then((res) => res.json())
      .then(setInfo);
  }, [sellerName]);

  /* ───────── Rakip kıyaslama ───────── */
  const handleCompare = () => {
    fetch(`https://trustmate-backend-api.onrender.com/recommend/${productName}`)
      .then((res) => res.json())
      .then(setComparison);
  };

  if (!info) return <div className="p-6">Yükleniyor...</div>;

  /* İngilizce -> Türkçe alan adları */
  const aspectMap = {
    delivery: "Teslimat",
    quality: "Ürün Kalitesi",
    return: "İade Süreci",
    customer_service: "Müşteri Hizmetleri",
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6 max-w-5xl mx-auto space-y-6">

      {/* ─── ÜRÜN & SATICI ─── */}
      <div className="bg-white shadow-md rounded p-6">
        <h1 className="text-3xl font-bold mb-2 text-indigo-700">{productName}</h1>
        <p className="text-lg font-semibold mb-4">Satıcı: {sellerName}</p>

        <p className="mb-4">
          Güven Puanı:{" "}
          <span className="font-bold text-yellow-700">
            {info.trust_score?.toFixed(2)}
          </span>
        </p>

        {info.general_reasoning && (
          <p className="text-sm text-gray-700 italic whitespace-pre-line mb-3">
            {info.general_reasoning}
          </p>
        )}

        {info.profile_reasoning && (
          <p className="text-sm text-gray-600 whitespace-pre-line">
            <span className="font-semibold text-gray-700">Profil Analizi:</span>{" "}
            {info.profile_reasoning}
          </p>
        )}
      </div>

      {/* ─── YORUMLAR ÖZETİ ─── */}
      <div className="bg-gray-50 p-4 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Yorumlar Özeti</h2>

        <div className="divide-y">
          {Object.entries(info.aspect_summary || {}).map(([key, val]) => {
            const pos = val.positive ?? 0;
            const neg = val.negative ?? 0;
            const total = pos + neg || 1;
            const posPct = Math.round((pos / total) * 100);
            const negPct = 100 - posPct;

            return (
              <div key={key} className="py-2 space-y-1">
                {/* başlık + sayılar */}
                <div className="flex justify-between items-center text-sm font-medium">
                  <span>{aspectMap[key] || key}</span>
                  <span className="text-gray-600">
                    {pos} olumlu, {neg} olumsuz yorum
                  </span>
                </div>

                {/* progress bar */}
                <div className="relative flex h-3 w-full overflow-hidden rounded bg-gray-200">
                  <div
                    className="absolute left-0 top-0 h-full bg-green-500"
                    style={{ width: `${posPct}%` }}
                    title={`${posPct}% olumlu`}
                  />
                  <div
                    className="absolute right-0 top-0 h-full bg-red-500"
                    style={{ width: `${negPct}%` }}
                    title={`${negPct}% olumsuz`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={handleCompare}
          className="mt-6 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          Rakiplerle Kıyasla
        </button>
      </div>

      {/* ─── RAKİP KIYASLAMA ─── */}
{/* ─── RAKİP KIYASLAMA ─── */}
{comparison && (
  <div className="space-y-4">
    {[comparison.recommended, ...comparison.alternatives].map((item, i) => {
      /* renk haritası */
      const badgeColor =
        item.trust_level?.[1] === "green"
          ? "text-green-600"
          : item.trust_level?.[1] === "yellow"
          ? "text-yellow-600"
          : "text-red-600";

      return (
        <div
          key={i}
          className="bg-white border rounded shadow p-4 hover:shadow-lg transition"
        >
          {/* üst satır: satıcı + güven etiketi */}
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-bold">{item.seller}</h4>
            <span className={`text-sm font-semibold ${badgeColor}`}>
              {item.trust_level?.[0]}
            </span>
          </div>

          {/* fiyat-puan */}
          <p className="text-sm text-gray-500">
            Fiyat: {item.price}₺ &nbsp;|&nbsp; Puan: {item.rating}
          </p>

          {/* güven skoru */}
          <p className="text-sm mt-1">
            Güven Skoru:{" "}
            <span className="font-semibold">{item.trust_score.toFixed(2)}</span>
          </p>

          {/* açıklama – uzun metin için satır kırma açık */}
          {item.explanation && (
            <p className="mt-2 text-sm whitespace-pre-line text-gray-700">
              {item.explanation}
            </p>
          )}
        </div>
      );
    })}
  </div>
)}

    </div>
  );
};

export default ProductDetail;
