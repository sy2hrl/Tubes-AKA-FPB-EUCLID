import React, { useRef, useState } from "react";
import { download, formatTime } from "../api";

export default function TimeChart({ rows }) {
    const [scale, setScale] = useState("log");
    const [point, setPoint] = useState(null);
    const chart = useRef(null);
    const width = 880;
    const height = 340;
    const left = 76;
    const right = 32;
    const top = 38;
    const bottom = 60;
    const minimum = Math.min(...rows.map((row) => row.size));
    const maximum = Math.max(...rows.map((row) => row.size));
    const peak =
        Math.max(
            ...rows.flatMap((row) => [row.iterative_ms, row.recursive_ms]),
            0.000001,
        ) * 1.2;
    const transform = (value) => (scale === "log" ? Math.log10(value) : value);
    const x = (value) =>
        left +
        ((transform(value) - transform(minimum)) /
            (transform(maximum) - transform(minimum))) *
            (width - left - right);
    const y = (value) =>
        height - bottom - (value / peak) * (height - top - bottom);
    const ticks =
        scale === "log"
            ? [
                  minimum,
                  ...[1, 10, 100, 1000, 10000].filter(
                      (value) => value > minimum && value < maximum,
                  ),
                  maximum,
              ]
            : Array.from(
                  { length: 5 },
                  (_, index) => minimum + ((maximum - minimum) * index) / 4,
              );
    const series = [
        {
            key: "iterative_ms",
            name: "Iteratif",
            color: "#016a71",
            dash: undefined,
        },
        {
            key: "recursive_ms",
            name: "Rekursif",
            color: "#475d65",
            dash: "7 5",
        },
    ];

    function exportChart() {
        const svg = chart.current.cloneNode(true);
        svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        download(
            new XMLSerializer().serializeToString(svg),
            "grafik-waktu-euclid.svg",
            "image/svg+xml",
        );
    }

    return (
        <section className="panel chart-panel" aria-labelledby="chart-title">
            <div className="panel-heading">
                <div>
                    <span className="eyebrow">Visualisasi</span>
                    <h3 id="chart-title">Waktu terhadap ukuran masukan.</h3>
                </div>
                <button
                    type="button"
                    className="text-button"
                    onClick={exportChart}
                >
                    Unduh SVG <span aria-hidden="true">↓</span>
                </button>
            </div>
            <div className="chart-toolbar">
                <div className="legend">
                    <span>
                        <i className="line blue" />
                        Iteratif
                    </span>
                    <span>
                        <i className="line gray" />
                        Rekursif
                    </span>
                </div>
                <label className="compact-label">
                    Sumbu N
                    <select
                        value={scale}
                        onChange={(event) => setScale(event.target.value)}
                    >
                        <option value="log">Logaritmik</option>
                        <option value="linear">Linear</option>
                    </select>
                </label>
            </div>
            <svg
                ref={chart}
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-labelledby="graph-title graph-description"
                className="chart"
                style={{
                    background: "#fff",
                    fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
                }}
            >
                <title id="graph-title">Perbandingan running time Euclid</title>
                <desc id="graph-description">
                    Median milidetik per N pasangan. Sumbu horizontal{" "}
                    {scale === "log" ? "logaritmik" : "linear"}. Detail angka
                    tersedia pada tabel perbandingan.
                </desc>
                <text x={left} y="19" fontSize="12" fill="#475d65">
                    Median waktu (ms)
                </text>
                <line
                    x1="620"
                    x2="640"
                    y1="15"
                    y2="15"
                    stroke="#016a71"
                    strokeWidth="2"
                />
                <text x="648" y="19" fontSize="12" fill="#475d65">
                    Iteratif
                </text>
                <line
                    x1="720"
                    x2="740"
                    y1="15"
                    y2="15"
                    stroke="#475d65"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                />
                <text x="748" y="19" fontSize="12" fill="#475d65">
                    Rekursif
                </text>
                {Array.from({ length: 5 }, (_, index) => {
                    const value = (peak * index) / 4;
                    return (
                        <g key={index}>
                            <line
                                x1={left}
                                x2={width - right}
                                y1={y(value)}
                                y2={y(value)}
                                stroke="#e8e8ed"
                            />
                            <text
                                x={left - 12}
                                y={y(value) + 4}
                                textAnchor="end"
                                fontSize="11"
                                fill="#475d65"
                            >
                                {value.toLocaleString("id-ID", {
                                    maximumSignificantDigits: 3,
                                })}
                            </text>
                        </g>
                    );
                })}
                {ticks.map((value, index) => (
                    <text
                        key={index}
                        x={x(value)}
                        y={height - bottom + 25}
                        textAnchor="middle"
                        fontSize="11"
                        fill="#475d65"
                    >
                        {Math.round(value).toLocaleString("id-ID")}
                    </text>
                ))}
                <text
                    x={(left + width - right) / 2}
                    y={height - 9}
                    textAnchor="middle"
                    fontSize="12"
                    fill="#475d65"
                >
                    Jumlah pasangan N ·{" "}
                    {scale === "log" ? "skala logaritmik" : "skala linear"}
                </text>
                {series.map((item) => (
                    <g key={item.key}>
                        <polyline
                            points={rows
                                .map(
                                    (row) =>
                                        `${x(row.size)},${y(row[item.key])}`,
                                )
                                .join(" ")}
                            fill="none"
                            stroke={item.color}
                            strokeWidth="2.5"
                            strokeDasharray={item.dash}
                            className="chart-series"
                        />
                        {rows.map((row) => (
                            <circle
                                key={row.size}
                                cx={x(row.size)}
                                cy={y(row[item.key])}
                                r="5"
                                fill={
                                    item.key === "iterative_ms"
                                        ? item.color
                                        : "#fff"
                                }
                                stroke={item.color}
                                strokeWidth="2"
                                tabIndex="0"
                                onMouseEnter={() =>
                                    setPoint({ ...row, ...item })
                                }
                                onFocus={() => setPoint({ ...row, ...item })}
                                onMouseLeave={() => setPoint(null)}
                                onBlur={() => setPoint(null)}
                                aria-label={`${item.name}, N ${row.size}, ${formatTime(row[item.key])} milidetik`}
                            >
                                <title>
                                    {item.name} · N={row.size} ·{" "}
                                    {formatTime(row[item.key])} ms
                                </title>
                            </circle>
                        ))}
                    </g>
                ))}
            </svg>
            <p className="chart-detail" aria-live="polite">
                {point
                    ? `${point.name} · ${point.size.toLocaleString("id-ID")} pasangan · ${formatTime(point[point.key])} ms`
                    : "Arahkan penunjuk atau fokuskan titik untuk melihat waktu pengukuran."}
            </p>
        </section>
    );
}
