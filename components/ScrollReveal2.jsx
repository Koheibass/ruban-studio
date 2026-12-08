import React, { useRef, useEffect } from 'react';

const ScrollRevealContainer2 = ({ children, move }) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        if (!sectionRef.current) return;
        // scrollreveal は読み込み時に document を参照するため、ブラウザでだけ読み込む
        import('scrollreveal').then(({ default: scrollReveal }) => {
            if (!sectionRef.current) return;
            scrollReveal().reveal(sectionRef.current, {
                duration: 1600,
                origin: 'left',
                distance: '50px',
                reset: true
            });
        });
    }, [sectionRef, move]);

    return <section ref={sectionRef}>{children}</section>;
};

export default ScrollRevealContainer2;
