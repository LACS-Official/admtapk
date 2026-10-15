import React, { useEffect, useState } from "react";
import { SITE_CONFIG } from '@/config/site';

interface StatsCounterProps {
  initialData?: Record<string, any> | null;
}

const StatsCounter: React.FC<StatsCounterProps> = ({ initialData }) => {
  const [statsData, setStatsData] = useState<Record<string, any>>(initialData || {});
  const [loading, setLoading] = useState(!initialData || Object.keys(initialData).length === 0);

  const { stats } = SITE_CONFIG;

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(stats.apiUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const result = await response.json();
        if (result.success && result.data) {
          setStatsData(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [stats.apiUrl]);

  const formatNumber = (val: any) => {
    const num = typeof val === 'string' ? parseInt(val) : val;
    if (isNaN(num)) return "0";
    return new Intl.NumberFormat("en-US").format(num);
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-12 md:gap-16 text-center max-w-5xl mx-auto">
      {stats.items.map((item: any, index: number) => (
        <div
          key={index}
          className="p-4 sm:p-6 border border-gray-100 dark:border-gray-800 rounded-xl bg-white dark:bg-black"
        >
          <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
            {!loading || statsData[item.key] !== undefined ? (
              <>
                {formatNumber(statsData[item.key] ?? item.value)}
                {item.suffix}
              </>
            ) : (
              <span>...</span>
            )}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCounter;
