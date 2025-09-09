import { getSystemDetails } from "@/lib/system";

export default async function StatsPage() {
    const systemInfo = await getSystemDetails();

    return (
        <main className="min-h-screen bg-gray-50 p-6">

            <img src="/py/image" className="w-2/3" alt="Stream" />
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">System Statistics</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* CPU Temperature Card */}
                    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">CPU Temperature</h3>
                                <p className="text-3xl font-bold text-red-600 mt-2">
                                    {systemInfo.cpuTemp}°C
                                </p>
                            </div>
                            <div className="text-red-500">
                                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                        <div className="mt-4">
                            <div className={`text-sm ${systemInfo.cpuTemp > 70 ? 'text-red-600' : systemInfo.cpuTemp > 60 ? 'text-yellow-600' : 'text-green-600'}`}>
                                {systemInfo.cpuTemp > 70 ? '🔥 High' : systemInfo.cpuTemp > 60 ? '⚠️ Warm' : '✅ Normal'}
                            </div>
                        </div>
                    </div>

                    {/* Memory Usage Card */}
                    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">Memory Usage</h3>
                                <p className="text-3xl font-bold text-blue-600 mt-2">
                                    {systemInfo.memoryUsage.usage}%
                                </p>
                            </div>
                            <div className="text-blue-500">
                                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                                </svg>
                            </div>
                        </div>
                        <div className="mt-4">
                            <div className="text-sm text-gray-600 space-y-1">
                                <div className="flex justify-between">
                                    <span>Used:</span>
                                    <span className="font-semibold">{systemInfo.memoryUsage.used} GB</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Free:</span>
                                    <span className="font-semibold">{systemInfo.memoryUsage.free} GB</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Total:</span>
                                    <span className="font-semibold">{systemInfo.memoryUsage.total} GB</span>
                                </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                                <div
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${systemInfo.memoryUsage.usage}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* System Information Card */}
                    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">System Info</h3>
                                <p className="text-sm text-gray-600 mt-2">
                                    {systemInfo.os.platform()} {systemInfo.os.arch()}
                                </p>
                            </div>
                            <div className="text-green-500">
                                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                        <div className="mt-4">
                            <div className="text-sm text-gray-600 space-y-1">
                                <div className="flex justify-between">
                                    <span>Hostname:</span>
                                    <span className="font-semibold">{systemInfo.os.hostname()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Uptime:</span>
                                    <span className="font-semibold">
                                        {Math.floor(systemInfo.os.uptime() / 3600)}h {Math.floor((systemInfo.os.uptime() % 3600) / 60)}m
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Load Avg:</span>
                                    <span className="font-semibold">
                                        {systemInfo.os.loadavg()[0].toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CPU Usage Card - Full Width */}
                    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500 md:col-span-2 lg:col-span-3">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-700">CPU Core Usage</h3>
                            <div className="text-purple-500">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {systemInfo.cpuUsage.map((usage, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-2xl font-bold text-purple-600 mb-2">
                                        {usage}%
                                    </div>
                                    <div className="text-sm text-gray-600 mb-2">
                                        Core {index + 1}
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${usage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 text-center">
                            <div className="text-sm text-gray-600">
                                Average CPU Usage: <span className="font-semibold text-purple-600">
                                    {(systemInfo.cpuUsage.reduce((acc, curr) => acc + parseFloat(curr), 0) / systemInfo.cpuUsage.length).toFixed(1)}%
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Real-time Update Notice */}
                <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center">
                        <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        <span className="text-blue-800 text-sm">
                            System statistics are updated on each page refresh. Refresh the page to see current values.
                        </span>
                    </div>
                </div>
            </div>
        </main>
    );
}