import { useState } from 'react';

export default function ColorChanger() {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [colorName, setColorName] = useState('أبيض');

  const colors = [
    { name: 'أحمر', value: '#ef4444', textColor: 'white' },
    { name: 'أخضر', value: '#22c55e', textColor: 'white' },
    { name: 'أزرق', value: '#3b82f6', textColor: 'white' },
    { name: 'أصفر', value: '#eab308', textColor: 'black' },
    { name: 'بنفسجي', value: '#a855f7', textColor: 'white' },
    { name: 'برتقالي', value: '#f97316', textColor: 'white' },
  ];

  const handleColorChange = (color, name) => {
    setBackgroundColor(color);
    setColorName(name);
  };

  const textColor =
    backgroundColor === '#ffffff' || backgroundColor === '#eab308'
      ? 'black'
      : 'white';

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center transition-colors duration-500"
      style={{ backgroundColor }}
    >
      <div className="text-center space-y-8">
        <h1 
          className="text-5xl font-bold mb-4 transition-colors duration-500"
          style={{ color: textColor }}
        >
          تطبيق تغيير الألوان
        </h1>

        <div 
          className="text-3xl font-semibold mb-8 transition-colors duration-500"
          style={{ color: textColor }}
        >
          اللون الحالي: <span className="font-bold">{colorName}</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => handleColorChange(color.value, color.name)}
              className="px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:scale-105 transform transition-all duration-200 hover:shadow-xl"
              style={{ 
                backgroundColor: color.value,
                color: color.textColor
              }}
            >
              {color.name}
            </button>
          ))}
        </div>

        <div 
          className="mt-8 text-lg opacity-75 transition-colors duration-500"
          style={{ color: textColor }}
        >
          اضغط على أي زر لتغيير لون الخلفية
        </div>
      </div>
    </div>
  );
}

