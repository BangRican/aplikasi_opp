// src/shared/components/StatCard.jsx
export default function StatCard({ title, value, percentage, isPositive, subtitle, icon }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
        <div className="p-3 rounded-xl bg-gray-50 flex items-center justify-center">
          {/* Nanti icon dinamis akan masuk ke sini */}
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm">
        <span className={`font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {isPositive ? '↗' : '↘'} {percentage}
        </span>
        <span className="text-gray-400 ml-2">{subtitle}</span>
      </div>
    </div>
  );
}