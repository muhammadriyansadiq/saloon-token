import { useQuery } from "@tanstack/react-query";
import { Table, Spin, Alert } from "antd";
import type { ColumnsType } from "antd/es/table";
import { ScissorOutlined } from "@ant-design/icons";
import { fetchBookings, type Booking, type Barber } from "../services/bookingService";

const BookingsDisplay = () => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["bookings"],
        queryFn: fetchBookings,
        refetchInterval: 30000,
        retry: 3,
    });

    const bookings = data?.data ?? [];

    // 1. Group bookings by barber dynamically
    const barberGroups = bookings.reduce((acc, booking) => {
        const barberId = booking.barberId;
        if (!acc[barberId]) {
            acc[barberId] = {
                barber: booking.barber,
                bookings: [],
            };
        }
        acc[barberId].bookings.push(booking);
        return acc;
    }, {} as Record<number, { barber: Barber; bookings: Booking[] }>);

    const barbersList = Object.values(barberGroups);

    // 2. Transform into table rows (Matrix: Row = Position in line, Column = Barber)
    const maxQueueLength = Math.max(0, ...barbersList.map(bg => bg.bookings.length));
    const tableDataSource = Array.from({ length: maxQueueLength }, (_, index) => {
        const row: any = { key: index };
        barbersList.forEach(({ barber }) => {
            row[`barber_${barber.id}`] = barberGroups[barber.id].bookings[index] || null;
        });
        return row;
    });

    // 3. Dynamic Columns Generation (One column for each barber in the API)
    const dynamicColumns: ColumnsType<any> = barbersList.map(({ barber }) => ({
        title: (
            <div className="flex flex-col items-center gap-2 py-4">
                <span className="text-emerald-400 font-display text-2xl tracking-widest uppercase font-black">
                    {barber.name}
                </span>
            </div>
        ),
        key: `barber_${barber.id}`,
        dataIndex: `barber_${barber.id}`,
        align: 'center',
        render: (booking: Booking | null) => {
            if (!booking) return null;
            const tokenNum = booking.token.split("-")[1] || booking.token;
            return (
                <div className="py-4 text-white font-display text-3xl font-bold uppercase tracking-tight">
                    {booking.user.username} - {tokenNum}
                </div>
            );
        }
    }));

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
                            Live Queue Monitor
                        </p>
                    </div>
                </div>
            </header>

            {/* ── Body ── */}
            <main className="flex-1 px-6 py-6 overflow-hidden">
                {isError && (
                    <Alert
                        type="error"
                        message="Connection Error"
                        description={(error as Error)?.message || "Retrying connection..."}
                        showIcon
                        className="mb-4"
                    />
                )}

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-full gap-6">
                        <Spin size="large" />
                        <p className="font-display text-xl tracking-widest animate-pulse" style={{ color: "#6366f1" }}>
                            LOADING DATA...
                        </p>
                    </div>
                ) : (
                    <div className="h-full rounded-[2rem] overflow-hidden border border-white/5 bg-slate-950/20 backdrop-blur-sm">
                        <Table
                            columns={dynamicColumns}
                            dataSource={tableDataSource}
                            pagination={false}
                            className="premium-table"
                            scroll={{ y: "calc(100vh - 220px)", x: 'max-content' }}
                            locale={{
                                emptyText: (
                                    <div className="py-20 text-center">
                                        <p className="font-display text-xl tracking-widest text-slate-800 uppercase font-black">
                                            No Active Sessions
                                        </p>
                                    </div>
                                ),
                            }}
                        />
                    </div>
                )}
            </main>

            <style>{`
                .premium-table .ant-table {
                    background: transparent !important;
                    color: white !important;
                }
                .premium-table .ant-table-thead > tr > th {
                    background: rgba(255,255,255,0.03) !important;
                    border-bottom: 2px solid rgba(99,102,241,0.2) !important;
                    padding: 10px !important;
                }
                .premium-table .ant-table-tbody > tr > td {
                    background: transparent !important;
                    border-bottom: 1px solid rgba(255,255,255,0.05) !important;
                    padding: 10px !important;
                    vertical-align: middle !important;
                }
                .premium-table .ant-table-tbody > tr:hover > td {
                    background: rgba(99,102,241,0.05) !important;
                }
            `}</style>
        </div>
    );
};

export default BookingsDisplay;
