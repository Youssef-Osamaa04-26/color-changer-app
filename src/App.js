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
      className="w-full min-h-screen flex items-center justify-center transition-colors duration-500"
      style={{ backgroundColor }}
    >
      <div className="text-center space-y-12 w-full px-4 sm:px-8 md:px-16 lg:px-24">
        <h1
          className="text-5xl font-bold transition-colors duration-500"
          style={{ color: textColor }}
        >
          تطبيق تغيير الألوان
        </h1>

        <div
          className="text-3xl font-semibold transition-colors duration-500"
          style={{ color: textColor }}
        >
          اللون الحالي: <span className="font-bold">{colorName}</span>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => handleColorChange(color.value, color.name)}
              className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-2xl font-bold text-lg shadow-lg hover:scale-110 transform transition-all duration-200"
              style={{
                backgroundColor: color.value,
                color: color.textColor,
              }}
            >
              {color.name}
            </button>
          ))}
        </div>

        <div
          className="text-lg opacity-80 transition-colors duration-500 mt-6"
          style={{ color: textColor }}
        >
          اضغط على أي زر لتغيير لون الخلفية
        </div>
      </div>
    </div>
  );
}

