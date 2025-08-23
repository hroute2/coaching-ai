'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  fillColor?: string;
  strokeWidth?: number;
  className?: string;
  showArea?: boolean;
}

export function Sparkline({
  data,
  width = 100,
  height = 32,
  color = 'currentColor',
  fillColor = 'rgba(99, 102, 241, 0.1)',
  strokeWidth = 2,
  className = '',
  showArea = true,
}: SparklineProps) {
  const pathData = useMemo(() => {
    if (data.length === 0) return '';

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return [x, y];
    });

    const pathString = points
      .map((point, index) => {
        const [x, y] = point;
        return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
      })
      .join(' ');

    const areaPath = showArea
      ? `${pathString} L ${width} ${height} L 0 ${height} Z`
      : '';

    return { pathString, areaPath };
  }, [data, width, height, showArea]);

  if (data.length === 0) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className="text-xs text-muted-foreground">データなし</div>
      </div>
    );
  }

  return (
    <div className={className}>
      <svg width={width} height={height} className="overflow-visible">
        {showArea && typeof pathData === 'object' && pathData.areaPath && (
          <motion.path
            d={pathData.areaPath}
            fill={fillColor}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
        )}
        <motion.path
          d={typeof pathData === 'object' ? pathData.pathString : pathData}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}

// よりリッチなスパークライン（トレンドと数値付き）
interface RichSparklineProps extends SparklineProps {
  label: string;
  value: string | number;
  change?: {
    value: string;
    trend: 'up' | 'down' | 'neutral';
  };
}

export function RichSparkline({
  label,
  value,
  change,
  data,
  ...sparklineProps
}: RichSparklineProps) {
  const getTrendColor = (trend: 'up' | 'down' | 'neutral') => {
    switch (trend) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'neutral') => {
    switch (trend) {
      case 'up': return '↗';
      case 'down': return '↘';
      default: return '→';
    }
  };

  return (
    <div className="flex flex-col space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        {change && (
          <span className={`text-xs font-medium ${getTrendColor(change.trend)}`}>
            {getTrendIcon(change.trend)} {change.value}
          </span>
        )}
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-xl font-semibold tabular-nums">{value}</span>
        <Sparkline data={data} {...sparklineProps} />
      </div>
    </div>
  );
}