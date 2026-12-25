"use client";
import React, { useEffect, useState, useCallback } from 'react';
import AvatarFallback from '../AvatarFallback';
import { BarChart } from '@mui/x-charts/BarChart';
import { BASE_URL, getAuthHeaders } from '@/services/api';

const chartSetting = {
  xAxis: [{ label: 'Ratings' }],
  width: 380,
  height: 260,
};

interface DoctorStat {
  title: string;
  link: string;
  thumbnail: string | null;
  numberOfReviews: number;
  avarageRating: number;
  id: number;
}

const valueFormatter = (value: number | null) => `${value} people`;

const DoctorReviewsAdmin = ({ doctor }: { doctor: DoctorStat }) => {
  const [dataset, setDataSet] = useState<Array<{ number: number; stars: number }> | undefined>();
  const [avgReviews, setAvgReviews] = useState<{ count: number; avgRating: number }>({
    count: 0,
    avgRating: 0,
  });

  const fetchBarChart = useCallback(async () => {
    if (!doctor.id) return;
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${BASE_URL}/get/reviews/barchart/${doctor.id}/${userId}`, {
        headers: getAuthHeaders(),
      });
      if (!response.ok) return;
      const data = await response.json();
      if (Array.isArray(data)) setDataSet(data);
    } catch (err) {
      console.error('Failed to fetch bar chart:', err);
    }
  }, [doctor.id]);

  const fetchAvgReviews = useCallback(async () => {
    if (!doctor.id) return;
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${BASE_URL}/get/doctor/avg/rating/${doctor.id}/${userId}`, {
        headers: getAuthHeaders(),
      });
      if (!response.ok) return;
      const data = await response.json();
      setAvgReviews(data);
    } catch (err) {
      console.error('Failed to fetch average rating:', err);
    }
  }, [doctor.id]);

  useEffect(() => {
    fetchBarChart();
    fetchAvgReviews();
  }, [fetchBarChart, fetchAvgReviews]);

  if (!doctor.id) {
    return (
      <div className="w-full h-full flex justify-center items-center py-8 text-sm text-slate-500">
        Select a doctor to inspect reviews.
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-start items-center w-full overflow-x-auto">
      <div className="flex flex-col items-center justify-center mb-2">
        <AvatarFallback
          className="w-36 h-36 object-cover object-top rounded-full mb-3 text-4xl"
          alt={doctor.title}
          src={doctor.thumbnail}
          name={doctor.title}
          width={144}
          height={144}
          iconSize="text-5xl"
        />
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-slate-800">{doctor.title}</p>
          <span className="flex items-center gap-1 text-sm text-slate-600">
            <span>{avgReviews.avgRating}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="#F59E0B"
              className="w-4 h-4"
            >
              <path
                fillRule="evenodd"
                d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-slate-400">({avgReviews.count} reviews)</span>
          </span>
        </div>
      </div>
      {dataset && dataset.length > 0 && (
        <BarChart
          dataset={dataset}
          yAxis={[{ scaleType: 'band', dataKey: 'stars' }]}
          series={[{ dataKey: 'number', label: 'Number of Reviews', valueFormatter }]}
          layout="horizontal"
          colors={['#0D9488']}
          {...chartSetting}
        />
      )}
    </div>
  );
};

export default React.memo(DoctorReviewsAdmin);
