/**
 * A rate (0.0006 is 0.06%) as a recap shows it. A rate under 1% keeps two
 * significant figures, so a day that peaked at 0.06% never reads as "0.00%";
 * one too small to show reads "<0.001%"; only a rate of exactly zero is "0%".
 */
export declare const recapPercent: (rate: number) => string;
/**
 * A rate in percent for a chart's axis: two significant figures under 1%,
 * so a small non-zero rate stays on the chart instead of rounding to zero.
 */
export declare const recapPercentValue: (rate: number) => number;
