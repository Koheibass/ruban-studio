import React, { useRef, useEffect } from 'react';

const ScrollRevealContainer = ({ children, move }) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        if (!sectionRef.current) return;
        // scrollreveal は読み込み時に document を参照するため、ブラウザでだけ読み込む
        import('scrollreveal').then(({ default: scrollReveal }) => {
            if (!sectionRef.current) return;
            scrollReveal().reveal(sectionRef.current, {
                reset: true,
                delay: 100,
                duration: 1000,
                opacity: 0,
                distance: '40px',
            });
        });
    }, [sectionRef, move]);

    return <section ref={sectionRef}>{children}</section>;
};

export default ScrollRevealContainer;
