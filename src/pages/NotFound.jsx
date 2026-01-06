import { logos } from "../assets/assets";

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <img src={logos.amet_logo} className="w-40 mb-10" />
            <h1 className="font-bold text-8xl text-primary-color">
                404
            </h1>
            <p className="text-lg font-semibold text-secondary-color">Page Not Found</p>
        </div>
    )
}

export default NotFound;