const ButtonLabel = ({ text }) => {
    const staggerDelay = text.length > 1 ? 0.5 / (text.length - 1) : 0;

    return (
        <>
            <span className="button-animated__original">{text}</span>
            <span aria-hidden="true" className="button-animated__letters">
                {Array.from(text).map((letter, index) => (
                    <span
                        key={`${letter}-${index}`}
                        style={{ transitionDelay: `${index * staggerDelay}s` }}
                    >
                        {letter === ' ' ? '\u00a0' : letter}
                    </span>
                ))}
            </span>
        </>
    );
};

export default ButtonLabel;
