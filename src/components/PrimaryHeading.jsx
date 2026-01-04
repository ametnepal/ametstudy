const PrimaryHeading = ({ text, className }) => {
    return (
        <h1 className={`text-2xl my-5 font-bold text-center text-secondary-color md:text-3xl lg:text-4xl after:content-[''] after:block after:w-16 after:h-0.5 after:bg-primary-color after:mx-auto after:mt-4 ${className}`}>
            {text}
        </h1>
    )
}

export default PrimaryHeading;