const Card = ({ icon, title, description }) => {
    return (
        <div id='card' className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-shadow cursor-default">
            <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100 shrink-0">
                {icon}
            </div>
            <div className="flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
                    {title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-snug">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default Card;