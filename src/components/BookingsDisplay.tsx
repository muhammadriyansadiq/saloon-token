import { useQuery } from "@tanstack/react-query";
import { Table, Badge, Spin, Alert } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
    UserOutlined,
    ScissorOutlined,
    CheckCircleOutlined,
    SyncOutlined,
    ExclamationCircleOutlined,
} from "@ant-design/icons";
import { fetchBookings, type Booking } from "../services/bookingService";

const getStatusConfig = (status: string) => {
    switch (status) {
        case "Service Completed":
            return {
                color: "#22c55e",
                bg: "rgba(34,197,94,0.12)",
                border: "rgba(34,197,94,0.4)",
                icon: <CheckCircleOutlined />,
                pulse: false,
            };
        case "Pending":
            return {
                color: "#f59e0b",
                bg: "rgba(245,158,11,0.12)",
                border: "rgba(245,158,11,0.4)",
                icon: <SyncOutlined spin />,
                pulse: true,
            };
        default:
            return {
                color: "#94a3b8",
                bg: "rgba(148,163,184,0.12)",
                border: "rgba(148,163,184,0.4)",
                icon: <ExclamationCircleOutlined />,
                pulse: false,
            };
    }
};

const columns: ColumnsType<Booking> = [
    {
        title: (
            <span className="text-cyan-400 font-display text-lg tracking-widest uppercase">
                # Token
            </span>
        ),
        dataIndex: "token",
        key: "token",
        width: "18%",
        align: "center",
        render: (token: string, record: Booking) => (
            <div className="flex flex-col items-center gap-1">
                <div
                    className="font-display font-black text-2xl tracking-wider"
                    style={{
                        color: "#00f5ff",
                        textShadow: "0 0 20px rgba(0,245,255,0.8), 0 0 40px rgba(0,245,255,0.4)",
                    }}
                >
                    {token.split("-")[1] || token}
                </div>
                <div className="text-slate-500 text-xs font-mono uppercase tracking-widest">
                    #{record.id.toString().padStart(3, "0")}
                </div>
            </div>
        ),
    },
    {
        title: (
            <span className="text-purple-400 font-display text-lg tracking-widest uppercase">
                Customer
            </span>
        ),
        key: "customer",
        width: "25%",
        render: (_: unknown, record: Booking) => (
            <div className="flex items-center gap-3">
                <div
                    className="flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0"
                    style={{
                        background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
                        boxShadow: "0 0 20px rgba(124,58,237,0.5)",
                    }}
                >
                    <UserOutlined className="text-white text-lg" />
                </div>
                <div>
                    <div className="text-white font-semibold text-base capitalize leading-tight">
                        {record.user.username}
                    </div>
                    <div className="text-slate-400 text-sm font-mono mt-0.5">
                        {record.user.phone}
                    </div>
                </div>
            </div>
        ),
    },
    {
        title: (
            <span className="text-emerald-400 font-display text-lg tracking-widest uppercase">
                Barber
            </span>
        ),
        key: "barber",
        width: "22%",
        render: (_: unknown, record: Booking) => (
            <div className="flex items-center gap-3">
                <div
                    className="flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0"
                    style={{
                        background: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
                        boxShadow: "0 0 20px rgba(16,185,129,0.5)",
                    }}
                >
                    <ScissorOutlined className="text-white text-lg" />
                </div>
                <div>
                    <div className="text-white font-semibold text-base capitalize leading-tight">
                        {record.barber.name}
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                        <Badge
                            status={record.barber.isAvailable ? "success" : "error"}
                            className="text-xs"
                        />
                        <span className="text-slate-400 text-xs">
                            {record.barber.isAvailable ? "Available" : "Busy"}
                        </span>
                        {/* {record.barber.isPremium && (
                            <span
                                className="text-xs px-1.5 py-0.5 rounded font-semibold"
                                style={{
                                    background: "rgba(251,191,36,0.15)",
                                    color: "#fbbf24",
                                    border: "1px solid rgba(251,191,36,0.3)",
                                }}
                            >
                                PRO
                            </span>
                        )} */}
                    </div>
                </div>
            </div>
        ),
    },
    // {
    //     title: (
    //         <span className="text-orange-400 font-display text-lg tracking-widest uppercase">
    //             Services
    //         </span>
    //     ),
    //     key: "services",
    //     width: "20%",
    //     render: (_: unknown, record: Booking) => (
    //         <div className="flex flex-wrap gap-1">
    //             {record.services.map((s) => (
    //                 <Tooltip key={s.id} title={`${s.duration} • Rs. ${s.discountPrice}`}>
    //                     <Tag
    //                         className="text-sm font-medium cursor-default"
    //                         style={{
    //                             background: "rgba(249,115,22,0.12)",
    //                             borderColor: "rgba(249,115,22,0.35)",
    //                             color: "#fb923c",
    //                             borderRadius: "6px",
    //                             padding: "2px 10px",
    //                         }}
    //                     >
    //                         {s.name}
    //                     </Tag>
    //                 </Tooltip>
    //             ))}
    //         </div>
    //     ),
    // },
    {
        title: (
            <span className="text-yellow-400 font-display text-lg tracking-widest uppercase">
                Status
            </span>
        ),
        dataIndex: "bookingStatus",
        key: "bookingStatus",
        width: "15%",
        align: "center",
        render: (status: string) => {
            const cfg = getStatusConfig(status);
            return (
                <div
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold"
                    style={{
                        background: cfg.bg,
                        border: `1px solid ${cfg.border}`,
                        color: cfg.color,
                        boxShadow: cfg.pulse ? `0 0 12px ${cfg.border}` : "none",
                    }}
                >
                    {cfg.icon}
                    <span>{status}</span>
                </div>
            );
        },
    },
];

const BookingsDisplay = () => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["bookings"],
        queryFn: fetchBookings,
        refetchInterval: 30000, // auto refresh every 30 seconds
        retry: 3,
    });

    const bookings = data?.data ?? [];
    const pendingCount = bookings.filter((b) => b.bookingStatus === "Pending").length;
    const completedCount = bookings.filter(
        (b) => b.bookingStatus === "Service Completed"
    ).length;

    // const lastUpdate = dataUpdatedAt
    //     ? new Date(dataUpdatedAt).toLocaleTimeString("en-PK", {
    //         hour: "2-digit",
    //         minute: "2-digit",
    //         second: "2-digit",
    //     })
    //     : "--:--:--";

    return (
        <div
            className="min-h-screen w-full flex flex-col"
            style={{ background: "linear-gradient(180deg, #05050f 0%, #0a0a1f 60%, #050510 100%)" }}
        >
            {/* ── Header ── */}
            <header
                className="flex-shrink-0 px-8 py-5 flex items-center justify-between"
                style={{
                    background: "rgba(255,255,255,0.02)",
                    borderBottom: "1px solid rgba(99,102,241,0.25)",
                    backdropFilter: "blur(10px)",
                }}
            >
                {/* Left – Branding */}
                <div className="flex items-center gap-4">
                    <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center"
                        style={{
                            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                            boxShadow: "0 0 30px rgba(99,102,241,0.6)",
                        }}
                    >
                        <ScissorOutlined className="text-white text-2xl" />
                    </div>
                    <div>
                        <h1
                            className="font-display font-black text-2xl tracking-widest"
                            style={{
                                background: "linear-gradient(90deg, #6366f1, #a78bfa, #00f5ff)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            SALOON TOKEN
                        </h1>
                        <p className="text-slate-500 text-xs tracking-[0.2em] uppercase font-mono">
                            Live Booking Display
                        </p>
                    </div>
                </div>

                {/* Center – Stats */}
                <div className="hidden md:flex items-center gap-6">
                    <StatCard label="Total" value={data?.total ?? 0} color="#6366f1" />
                    <StatCard label="Pending" value={pendingCount} color="#f59e0b" pulse />
                    <StatCard label="Completed" value={completedCount} color="#22c55e" />
                </div>

                {/* Right – Time & Refresh */}
                {/* <div className="flex flex-col items-end gap-1">
                    <LiveClock />
                    <div className="flex items-center gap-2 text-slate-500 text-xs font-mono">
                        <ClockCircleOutlined />
                        <span>Updated: {lastUpdate}</span>
                        <button
                            onClick={() => refetch()}
                            className="ml-2 text-indigo-400 hover:text-indigo-300 text-xs underline transition-colors"
                        >
                            Refresh
                        </button>
                    </div>
                </div> */}
            </header>

            {/* ── Body ── */}
            <main className="flex-1 px-6 py-6 overflow-hidden">
                {isError && (
                    <Alert
                        type="error"
                        message="Connection Error"
                        description={
                            (error as Error)?.message ||
                            "Unable to reach the server. Retrying..."
                        }
                        showIcon
                        className="mb-4"
                        style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#fca5a5" }}
                    />
                )}

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-80 gap-6">
                        <Spin size="large" />
                        <p
                            className="font-display text-xl tracking-widest animate-pulse"
                            style={{ color: "#6366f1" }}
                        >
                            LOADING BOOKINGS...
                        </p>
                    </div>
                ) : (
                    <Table<Booking>
                        columns={columns}
                        dataSource={bookings}
                        rowKey="id"
                        pagination={false}
                        size="large"
                        scroll={{ y: "calc(100vh - 200px)" }}
                        locale={{
                            emptyText: (
                                <div className="py-20 text-center">
                                    <ScissorOutlined
                                        className="text-6xl mb-4"
                                        style={{ color: "rgba(99,102,241,0.4)" }}
                                    />
                                    <p className="font-display text-xl tracking-widest text-slate-600">
                                        NO BOOKINGS YET
                                    </p>
                                </div>
                            ),
                        }}
                        rowClassName={(_, index) =>
                            index % 2 === 0 ? "booking-row-even" : "booking-row-odd"
                        }
                        style={{
                            background: "transparent",
                        }}
                        components={{
                            table: (props: React.HTMLAttributes<HTMLTableElement>) => (
                                <table
                                    {...props}
                                    style={{
                                        borderCollapse: "separate",
                                        borderSpacing: "0 8px",
                                    }}
                                />
                            ),
                        }}
                    />
                )}
            </main>

            {/* ── Footer ── */}
            <footer
                className="flex-shrink-0 py-3 px-8 flex items-center justify-between"
                style={{
                    borderTop: "1px solid rgba(99,102,241,0.15)",
                    background: "rgba(255,255,255,0.01)",
                }}
            >
                <span className="text-slate-600 text-xs font-mono tracking-widest uppercase">
                    Auto-refresh every 30s
                </span>
                <div className="flex items-center gap-2">
                    <div
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{ backgroundColor: "#22c55e", boxShadow: "0 0 6px #22c55e" }}
                    />
                    <span className="text-emerald-500 text-xs font-mono">LIVE</span>
                </div>
                <span className="text-slate-600 text-xs font-mono tracking-widest uppercase">
                    Saloon Token System
                </span>
            </footer>

            {/* ── Inline Styles for row hover ── */}
            <style>{`
        .ant-table-thead > tr > th {
          background: rgba(99,102,241,0.08) !important;
          border-bottom: 1px solid rgba(99,102,241,0.25) !important;
          padding: 16px 20px !important;
        }
        .ant-table-tbody > tr > td {
          background: transparent !important;
          border-bottom: 1px solid rgba(255,255,255,0.04) !important;
          padding: 18px 20px !important;
          vertical-align: middle !important;
        }
        .ant-table-tbody > tr:hover > td {
          background: rgba(99,102,241,0.08) !important;
        }
        .booking-row-even > td {
          background: rgba(255,255,255,0.015) !important;
        }
        .booking-row-odd > td {
          background: rgba(99,102,241,0.03) !important;
        }
        .ant-spin-dot-item {
          background-color: #6366f1 !important;
        }
        .ant-table-empty .ant-table-tbody > tr > td {
          border: none !important;
        }
      `}</style>
        </div>
    );
};

/* ── Helper Sub-components ── */

const StatCard = ({
    label,
    value,
    color,
    pulse = false,
}: {
    label: string;
    value: number;
    color: string;
    pulse?: boolean;
}) => (
    <div
        className="flex flex-col items-center px-5 py-2 rounded-xl"
        style={{
            background: `${color}11`,
            border: `1px solid ${color}33`,
        }}
    >
        <span
            className={`font-display font-black text-3xl ${pulse ? "animate-pulse" : ""}`}
            style={{ color, textShadow: `0 0 20px ${color}88` }}
        >
            {value}
        </span>
        <span className="text-slate-500 text-xs tracking-widest uppercase font-mono">
            {label}
        </span>
    </div>
);

// const LiveClock = () => {
//     const [time, setTime] = React.useState(new Date());
//     React.useEffect(() => {
//         const id = setInterval(() => setTime(new Date()), 1000);
//         return () => clearInterval(id);
//     }, []);

//     return (
//         <div
//             className="font-display font-bold text-xl tracking-widest"
//             style={{
//                 color: "#00f5ff",
//                 textShadow: "0 0 15px rgba(0,245,255,0.6)",
//             }}
//         >
//             {time.toLocaleTimeString("en-PK", {
//                 hour: "2-digit",
//                 minute: "2-digit",
//                 second: "2-digit",
//                 hour12: false,
//             })}
//         </div>
//     );
// };

import React from "react";

export default BookingsDisplay;
