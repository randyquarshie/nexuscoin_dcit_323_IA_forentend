const FeatureCard = ({ title, description }) => {
  return (
    <div className="p-6 shadow-lg rounded-xl">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-gray-500 mt-2">{description}</p>
    </div>
  );
};

export default FeatureCard;