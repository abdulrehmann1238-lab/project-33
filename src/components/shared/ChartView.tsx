'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  TooltipProps
} from 'recharts';

interface ChartDataPoint {
  date: string;
  price: number;
  volume: number;
  predicted?: number;
}

interface ChartViewProps {
  data: ChartDataPoint[];
  ticker: string;
  isPositive?: boolean;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    const price = payload[0].value;
    const volume = payload[1]?.value;
    const predicted = payload[0].payload.predicted;

    return (
      <div className="glass-panel premium-border rounded-lg p-3.5 shadow-premium text-xs font-sans text-slate-800">
        <div className="font-semibold text-slate-400 mb-1.5">{label}</div>
        <div className="flex items-center justify-between gap-6 mb-1">
          <span className="text-slate-500">Price:</span>
          <span className="font-bold text-slate-900">${price?.toFixed(2)}</span>
        </div>
        {volume !== undefined && (
          <div className="flex items-center justify-between gap-6 mb-1">
            <span className="text-slate-500">Volume:</span>
            <span className="font-medium text-slate-700">{(volume / 1000).toFixed(1)}k</span>
          </div>
        )}
        {predicted !== undefined && (
          <div className="mt-1.5 pt-1.5 border-t border-slate-100 flex items-center justify-between gap-6">
            <span className="text-gold-600 font-medium">AI Forecast:</span>
            <span className="font-bold text-gold-600">${predicted.toFixed(2)}</span>
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default function ChartView({ data, ticker, isPositive = true }: ChartViewProps) {
  // We append a final projected node if "predicted" exists to show a forward dashed gold prediction line.
  const chartPoints = [...data];
  const lastPoint = chartPoints[chartPoints.length - 1];
  
  if (lastPoint && lastPoint.predicted !== undefined) {
    chartPoints.push({
      date: 'Forecast',
      price: lastPoint.predicted,
      volume: 0,
      predicted: lastPoint.predicted
    });
  }

  const strokeColor = isPositive ? '#059669' : '#E11D48';
  const fillColorId = `colorPrice-${ticker}`;

  return (
    <div className="w-full flex flex-col gap-4 font-sans select-none">
      {/* Price Area Chart */}
      <div className="h-64 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartPoints} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={fillColorId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={strokeColor} stopOpacity={0.06} />
                <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.08} />
                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 23, 42, 0.03)" vertical={false} />
            <XAxis
              dataKey="date"
              stroke="#94A3B8"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke="#94A3B8"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              domain={['auto', 'auto']}
              dx={-5}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Standard Price Area */}
            <Area
              type="monotone"
              dataKey="price"
              stroke={strokeColor}
              strokeWidth={2}
              fillOpacity={1}
              fill={`url(#${fillColorId})`}
              activeDot={{ r: 4, strokeWidth: 0, fill: strokeColor }}
            />

            {/* AI Prediction Forecast Overlay (dotted line connects last price to forecast) */}
            {lastPoint && lastPoint.predicted !== undefined && (
              <Area
                type="monotone"
                dataKey="predicted"
                stroke="#D4AF37"
                strokeWidth={2}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#colorForecast)"
                activeDot={{ r: 5, strokeWidth: 0, fill: '#D4AF37' }}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Volume Histogram Chart */}
      <div className="h-16 w-full opacity-60">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
            <XAxis dataKey="date" hide />
            <YAxis hide />
            <Bar
              dataKey="volume"
              fill={isPositive ? 'rgba(5, 150, 105, 0.15)' : 'rgba(225, 29, 72, 0.15)'}
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
