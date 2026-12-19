import { useEffect, useState } from 'react';

const words = ['SEO', 'UI/UX','code'];

const TextAni_type = () => {
    const [wordIndex, setWordIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex];
        let timeout;

        if (!isDeleting && displayedText === currentWord) {
            timeout = setTimeout(() => setIsDeleting(true), 3000);
        } else if (isDeleting && displayedText === '') {
            timeout = setTimeout(() => {
                setWordIndex((currentIndex) => (currentIndex + 1) % words.length);
                setIsDeleting(false);
            }, 300);
        } else {
            timeout = setTimeout(() => {
                setDisplayedText(
                    currentWord.slice(0, displayedText.length + (isDeleting ? -1 : 1))
                );
            }, isDeleting ? 80 : 180);
        }

        return () => clearTimeout(timeout);
    }, [displayedText, isDeleting, wordIndex]);

    return (
        <div>
            <span aria-hidden="true" className='block w-full min-h-24 sm:min-h-36 md:min-h-50 text-[clamp(3.25rem,16vw,12.5rem)] leading-none special-text mt-2'>
                {displayedText}
            </span>
        </div>
    );
};

export default TextAni_type;