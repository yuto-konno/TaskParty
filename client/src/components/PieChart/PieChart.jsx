import { forwardRef } from "react";
import clsx from "clsx";
import "./PieChart.css";
import PropTypes from "prop-types";

/**
 * PieChart component - Donut chart showing contribution percentage
 * against the group average, with a dashed marker pointing at the average.
 *
 * @param {number} percentage - 0 to 100, the "you" slice
 * @param {number} avgPercentage - 0 to 100, position of the average marker
 * @param {string} centerLabel - text shown in the center (default: percentage + '%')
 * @param {string} centerSublabel - small text below center label (default: 'YOU')
 * @param {number} size - diameter in px (default: 160)
 * @param {number} thickness - stroke width (default: 28)
 * @param {string} className
 */
const PieChart = forwardRef(function PieChart(
  {
    percentage = 0,
    avgPercentage,
    centerLabel,
    centerSublabel = "YOU",
    size = 160,
    thickness = 28,
    className,
    ...props
  },
  ref,
) {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const youOffset = circumference * (1 - percentage / 100);
  const cx = size / 2;
  const cy = size / 2;

  const hasAvgMarker = typeof avgPercentage === "number";
  // Angle in degrees, 0 = 12 o'clock, increasing clockwise.
  const avgAngle = (avgPercentage / 100) * 360 - 90;
  const avgAngleRad = (avgAngle * Math.PI) / 180;
  const markerInner = radius - thickness / 2;
  const markerOuter = radius + thickness / 2;
  const leaderEnd = markerOuter + 14;
  const labelPoint = markerOuter + 24;

  const avgLine = hasAvgMarker && {
    x1: cx + markerInner * Math.cos(avgAngleRad),
    y1: cy + markerInner * Math.sin(avgAngleRad),
    x2: cx + markerOuter * Math.cos(avgAngleRad),
    y2: cy + markerOuter * Math.sin(avgAngleRad),
    leaderX: cx + leaderEnd * Math.cos(avgAngleRad),
    leaderY: cy + leaderEnd * Math.sin(avgAngleRad),
    labelX: cx + labelPoint * Math.cos(avgAngleRad),
    labelY: cy + labelPoint * Math.sin(avgAngleRad),
  };

  return (
    <div
      ref={ref}
      className={clsx("pie_wrapper", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-label={`Contribution: ${percentage}%`}
        role='img'
        overflow='visible'
      >
        {/* Rest of the group's contribution (teal) */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill='none'
          className='pie_slice_rest'
          strokeWidth={thickness}
        />
        {/* Your slice (yellow) */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill='none'
          className='pie_slice_you'
          strokeWidth={thickness}
          strokeDasharray={circumference}
          strokeDashoffset={youOffset}
          transform={`rotate(-90 ${cx} ${cy})`}
        />
        {/* Average marker: tick on the ring + dashed leader line + label */}
        {hasAvgMarker && (
          <g className='pie_avg_marker'>
            <line
              x1={avgLine.x1}
              y1={avgLine.y1}
              x2={avgLine.x2}
              y2={avgLine.y2}
              className='pie_avg_tick'
            />
            <line
              x1={avgLine.x2}
              y1={avgLine.y2}
              x2={avgLine.leaderX}
              y2={avgLine.leaderY}
              className='pie_avg_leader'
            />
            <text
              x={avgLine.labelX}
              y={avgLine.labelY}
              className='pie_avg_label'
              textAnchor={avgLine.labelX >= cx ? "start" : "end"}
              dominantBaseline='middle'
            >
              avg
            </text>
          </g>
        )}
      </svg>

      <div className='pie_center'>
        <span className='pie_pct'>{centerLabel ?? `${percentage}%`}</span>
        <span className='pie_sublabel'>{centerSublabel}</span>
      </div>
    </div>
  );
});

PieChart.propTypes = {
  percentage: PropTypes.number,
  avgPercentage: PropTypes.number,
  centerLabel: PropTypes.string,
  centerSublabel: PropTypes.string,
  size: PropTypes.number,
  thickness: PropTypes.number,
  className: PropTypes.string,
};

export default PieChart;
