"use client";

import { useState, useEffect, useRef } from "react";

export default function StreamPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [streamStatus, setStreamStatus] = useState<'connecting' | 'connected' | 'error'>('connecting');
    const videoRef = useRef<HTMLImageElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const img = videoRef.current;
        if (!img) return;

        const handleLoad = () => {
            setIsLoading(false);
            setStreamStatus('connected');
            setError(null);
        };

        const handleError = () => {
            setIsLoading(false);
            setStreamStatus('error');
            setError('Failed to load stream. Please check your connection.');
        };

        img.addEventListener('load', handleLoad);
        img.addEventListener('error', handleError);

        return () => {
            img.removeEventListener('load', handleLoad);
            img.removeEventListener('error', handleError);
        };
    }, []);

    const toggleFullscreen = () => {
        if (!isFullscreen) {
            containerRef.current?.requestFullscreen?.();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen?.();
            setIsFullscreen(false);
        }
    };

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    const refreshStream = () => {
        setIsLoading(true);
        setStreamStatus('connecting');
        setError(null);
        const img = videoRef.current;
        if (img) {
            // Force refresh by adding timestamp
            const url = new URL(img.src);
            url.searchParams.set('t', Date.now().toString());
            img.src = url.toString();
        }
    };

    return (
        <div
            ref={containerRef}
            className={`min-h-screen bg-gradient-to-br from-gray-900 to-black ${isFullscreen ? 'p-0' : 'p-4 md:p-8'
                }`}
        >
            {/* Header - Hidden in fullscreen */}
            {!isFullscreen && (
                <div className="max-w-7xl mx-auto mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-2">
                                🎥 Raspberry Pi Stream
                            </h1>
                            <p className="text-gray-400">
                                Live video feed from your Raspberry Pi camera
                            </p>
                        </div>
                        <div className="flex items-center space-x-3">
                            {/* Status Indicator */}
                            <div className="flex items-center space-x-2">
                                <div className={`w-3 h-3 rounded-full ${streamStatus === 'connected' ? 'bg-green-500 animate-pulse' :
                                    streamStatus === 'connecting' ? 'bg-yellow-500 animate-pulse' :
                                        'bg-red-500'
                                    }`} />
                                <span className="text-sm text-gray-300 capitalize">
                                    {streamStatus}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Stream Container */}
            <div className={`max-w-7xl mx-auto ${isFullscreen ? 'h-screen flex items-center justify-center' : ''}`}>
                <div className={`relative bg-black rounded-lg overflow-hidden shadow-2xl ${isFullscreen ? 'w-full h-full' : 'aspect-[1640/1232]'
                    }`}>

                    {/* Loading Overlay */}
                    {isLoading && (
                        <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center z-10">
                            <div className="text-center">
                                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                <p className="text-white text-lg">Connecting to stream...</p>
                                <p className="text-gray-400 text-sm">This may take a few moments</p>
                            </div>
                        </div>
                    )}

                    {/* Error Overlay */}
                    {error && (
                        <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center z-10">
                            <div className="text-center max-w-md">
                                <div className="text-red-500 text-6xl mb-4">⚠️</div>
                                <h3 className="text-white text-xl font-semibold mb-2">Stream Unavailable</h3>
                                <p className="text-gray-400 mb-6">{error}</p>
                                <button
                                    onClick={refreshStream}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors duration-200"
                                >
                                    🔄 Retry Connection
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Stream Image */}
                    <img
                        ref={videoRef}
                        src="/py/stream"
                        alt="Raspberry Pi Live Stream"
                        className={`w-full h-full object-contain ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
                        onLoad={() => {
                            setIsLoading(false);
                            setStreamStatus('connected');
                            setError(null);
                        }}
                        onError={() => {
                            setIsLoading(false);
                            setStreamStatus('error');
                            setError('Failed to load stream. Please check your connection.');
                        }}
                    />

                    {/* Stream Controls Overlay */}
                    <div className={`absolute bottom-4 left-4 right-4 bg-black bg-opacity-50 backdrop-blur-sm rounded-lg p-4 ${isFullscreen ? 'opacity-0 hover:opacity-100' : ''
                        } transition-opacity duration-300`}>
                        <div className="flex items-center justify-between">

                            {/* Stream Info */}
                            <div className="text-white">
                                <div className="text-sm font-medium">Resolution: 1640 × 1232</div>
                                <div className="text-xs text-gray-300">
                                    {streamStatus === 'connected' ? 'Live Stream Active' : 'Stream Offline'}
                                </div>
                            </div>

                            {/* Controls */}
                            <div className="flex items-center space-x-3">

                                {/* Refresh Button */}
                                <button
                                    onClick={refreshStream}
                                    disabled={isLoading}
                                    className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white p-2 rounded-lg transition-colors duration-200"
                                    title="Refresh Stream"
                                >
                                    <svg className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                </button>

                                {/* Fullscreen Button */}
                                <button
                                    onClick={toggleFullscreen}
                                    className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg transition-colors duration-200"
                                    title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                                >
                                    {isFullscreen ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Stream Quality Badge */}
                    {streamStatus === 'connected' && !isFullscreen && (
                        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                            🔴 LIVE
                        </div>
                    )}
                </div>

                {/* Stream Information Panel - Hidden in fullscreen */}
                {!isFullscreen && (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">

                        {/* Stream Stats */}
                        <div className="bg-gray-800 rounded-lg p-6">
                            <div className="flex items-center mb-3">
                                <div className="bg-blue-500 p-2 rounded-lg mr-3">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-white font-semibold">Stream Details</h3>
                            </div>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between text-gray-300">
                                    <span>Resolution:</span>
                                    <span className="text-white">1640 × 1232</span>
                                </div>
                                <div className="flex justify-between text-gray-300">
                                    <span>Format:</span>
                                    <span className="text-white">MJPEG</span>
                                </div>
                                <div className="flex justify-between text-gray-300">
                                    <span>Source:</span>
                                    <span className="text-white">Raspberry Pi Camera</span>
                                </div>
                            </div>
                        </div>

                        {/* Connection Status */}
                        <div className="bg-gray-800 rounded-lg p-6">
                            <div className="flex items-center mb-3">
                                <div className={`p-2 rounded-lg mr-3 ${streamStatus === 'connected' ? 'bg-green-500' :
                                    streamStatus === 'connecting' ? 'bg-yellow-500' : 'bg-red-500'
                                    }`}>
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                                    </svg>
                                </div>
                                <h3 className="text-white font-semibold">Connection</h3>
                            </div>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between text-gray-300">
                                    <span>Status:</span>
                                    <span className={`font-medium capitalize ${streamStatus === 'connected' ? 'text-green-400' :
                                        streamStatus === 'connecting' ? 'text-yellow-400' : 'text-red-400'
                                        }`}>
                                        {streamStatus}
                                    </span>
                                </div>
                                <div className="flex justify-between text-gray-300">
                                    <span>Endpoint:</span>
                                    <span className="text-white text-xs">/py/stream</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-gray-800 rounded-lg p-6">
                            <div className="flex items-center mb-3">
                                <div className="bg-purple-500 p-2 rounded-lg mr-3">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                                    </svg>
                                </div>
                                <h3 className="text-white font-semibold">Quick Actions</h3>
                            </div>
                            <div className="space-y-3">
                                <button
                                    onClick={refreshStream}
                                    disabled={isLoading}
                                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white py-2 px-4 rounded-lg text-sm transition-colors duration-200"
                                >
                                    🔄 Refresh Stream
                                </button>
                                <button
                                    onClick={toggleFullscreen}
                                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm transition-colors duration-200"
                                >
                                    ⛶ Fullscreen View
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
