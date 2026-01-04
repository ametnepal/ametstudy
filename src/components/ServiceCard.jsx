const ServiceCard = ({ service, index }) => {
    return (
        <div 
            key={index}
            className="relative overflow-hidden cursor-pointer h-[300px] group md:h-[450px] rounded-xl"
        >
            <div className="absolute inset-0">
                <img 
                    src={service.image} 
                    alt={service.title}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 transition-all duration-500 bg-black/40 group-hover:bg-black/20" />
            </div>

            <div className="absolute inset-0 transition-all duration-500 bg-gradient-to-br from-primary-color/0 via-primary-color/0 to-primary-color/0 group-hover:from-primary-color/80 group-hover:via-primary-color/60 group-hover:to-primary-color/40" />

            <div className="relative flex flex-col justify-between h-full p-6">

                <div className="flex items-start justify-between">
                    {/* <div className="p-2 rounded-lg bg-white/20 backdrop-blur-sm">
                        <span className="text-2xl text-white">{service.icon}</span>
                    </div> */}
                    <span className="text-sm font-semibold text-white/80">
                        0{index + 1}
                    </span>
                </div>
                
                <div>
                    <h3 className="mb-2 text-xl font-bold text-white transition-all duration-300 group-hover:mb-3">
                        {service.title}
                    </h3>
                    
                    <div className="overflow-hidden">
                        <p className="text-sm transition-all duration-500 delay-100 transform translate-y-full opacity-0 text-white/90 group-hover:translate-y-0 group-hover:opacity-100 max-h-0 group-hover:max-h-40">
                            {service.description}
                        </p>
                    </div>
                    
                    <button className="px-4 py-2 mt-3 font-semibold text-white transition-all duration-200 rounded-lg bg-primary-color hover:opacity-80">
                        Learn More
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ServiceCard;