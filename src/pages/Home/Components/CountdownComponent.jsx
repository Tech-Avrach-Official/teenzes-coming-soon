import React, { useState, useEffect } from 'react';
import CountDownBg from '@/assets/countdown-bg.png'
import CountDownImg from '@/assets/countdown.png'

export default function CountdownComponent() {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const targetDate = new Date('2025-10-31T23:59:59').getTime();

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(interval);
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            } else {
                setTimeLeft({
                    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((distance % (1000 * 60)) / 1000)
                });
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const timeUnits = [
        { value: timeLeft.days, label: 'Days', shadow: '0 8px 0 #ff6b35' },
        { value: timeLeft.hours, label: 'Hours', shadow: '0 8px 0 #ff6b35' },
        { value: timeLeft.minutes, label: 'Minutes', shadow: '0 8px 0 #ffd93d' },
        { value: timeLeft.seconds, label: 'Seconds', shadow: '0 8px 0 #a78bfa' }
    ];

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Comic+Neue:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&display=swap');
                
                .countdown-font {
                    font-family: 'Comic Neue', cursive;
                }
            `}</style>

            <div className="relative w-full h-screen overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-fixed bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url('${CountDownBg}')`
                    }}
                />

                <div className="relative flex items-center justify-center h-full px-4">
                    <div
                        className="w-full max-w-[95vw] sm:max-w-[85vw] md:max-w-[75vw] lg:max-w-[60vw] xl:max-w-[50vw] 
                                   h-auto min-h-[400px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[60vh]
                                   bg-cover bg-center bg-no-repeat rounded-lg 
                                   flex flex-col items-center justify-center 
                                   p-4 sm:p-6 md:p-8"
                        style={{
                            backgroundImage: "url('" + CountDownImg + "')",
                        }}
                    >
                        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8 w-full">
                            {timeUnits.map((unit, index) => (
                                <div 
                                    key={unit.label}
                                    className="countdown-card bg-white rounded-2xl sm:rounded-3xl 
                                               pt-2 sm:pt-3 pb-0 px-2 sm:px-3 
                                               flex-shrink-0 w-[70px] sm:w-[90px] md:w-[110px] lg:w-[120px]
                                               relative" 
                                    style={{ boxShadow: unit.shadow }}
                                >
                                    <div className="countdown-font text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 
                                                    font-bold text-black mb-1 sm:mb-2 text-center">
                                        {unit.value}
                                    </div>
                                    <div className="countdown-font text-xs sm:text-sm md:text-base lg:text-xl 
                                                    font-bold text-orange-600 text-center pb-1 sm:pb-2">
                                        {unit.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        <h2 className="countdown-font text-black 
                                       text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                                       font-bold bg-white 
                                       px-4 sm:px-6 md:px-8 
                                       py-2 sm:py-3 
                                       rounded-lg">
                            Countdown
                        </h2>
                    </div>
                </div>
            </div>
        </>
    );
}