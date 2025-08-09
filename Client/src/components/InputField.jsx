const InputField = ({ label, name, type = "text", value, onChange, ...props }) => {
  return (
    <div className="mb-4">
      {label && <label className="block mb-1 font-medium">{label}</label>}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
        {...props}
      />
    </div>
  );
};

export default InputField;