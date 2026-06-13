'use client';

import { useState } from 'react';

export default function Home() {
  const [task, setTask] = useState('dishes');
  const [water, setWater] = useState<number | ''>(5);
  const [result, setResult] = useState<{ ash: number; time: string; steps: string } | null>(null);
  
  // Добавляем новые состояния для загрузки и ошибок
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Сбрасываем старые ошибки и включаем лоадер перед новым запросом
    setError(null);
    setIsLoading(true);
    
    try {
      // Отправляем данные на наш NestJS бэкенд
      const response = await fetch('https://eco-ash-api.onrender.com/api/calculator/recipe', {
      method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          task: task,
          water: Number(water),
        }),
      });

      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }

      // Получаем готовый ответ и обновляем интерфейс
      const data = await response.json();
      setResult(data);

    } catch (err) {
      console.error('Ошибка связи с сервером:', err);
      // Записываем ошибку в стейт, чтобы показать ее красиво на странице
      setError('Не удалось связаться с сервером. Проверьте, запущен ли бэкенд (порт 3001).');
    } finally {
      // Выключаем лоадер в любом случае (и при успехе, и при ошибке)
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      
      {/* Шапка сайта */}
      <header className="bg-emerald-800 text-emerald-50 py-6 shadow-md">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-wide flex items-center gap-2">
            🌿 EcoAsh Resource
          </h1>
          <nav className="text-emerald-200 text-sm font-medium">
            Альтернатива бытовой химии
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Информационный блок */}
        <section className="flex flex-col justify-center">
          <h2 className="text-4xl font-extrabold text-emerald-900 mb-6 leading-tight">
            Природная чистота <br/>без вреда для экологии
          </h2>
          <p className="text-lg text-stone-600 mb-6">
            Древесная зола веками использовалась нашими предками для стирки и мытья. 
            Она содержит карбонат калия, который в сочетании с водой образует мощное, 
            но полностью биоразлагаемое чистящее средство — <b>щелок</b>.
          </p>
          <ul className="space-y-3 text-stone-700 font-medium">
            <li className="flex items-center gap-3">
              <span className="text-emerald-500 text-xl">✓</span> 100% экологичный состав
            </li>
            <li className="flex items-center gap-3">
              <span className="text-emerald-500 text-xl">✓</span> Безопасно для водоемов и почвы
            </li>
            <li className="flex items-center gap-3">
              <span className="text-emerald-500 text-xl">✓</span> Не вызывает аллергии
            </li>
          </ul>
        </section>

        {/* Блок калькулятора */}
        <section className="bg-white p-8 rounded-3xl shadow-xl border border-stone-100">
          <h3 className="text-2xl font-bold text-stone-800 mb-6">Интерактивный Эко-калькулятор</h3>
          
          <form onSubmit={handleCalculate} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-stone-600 mb-2">
                Для чего вам нужно моющее средство?
              </label>
              <select 
                value={task}
                onChange={(e) => setTask(e.target.value)}
                className="w-full p-3 border border-stone-300 rounded-xl bg-stone-50 focus:ring-2 focus:ring-emerald-500 outline-none transition-all cursor-pointer"
              >
                <option value="dishes">Мытье посуды (от жира)</option>
                <option value="laundry">Стирка белья</option>
                <option value="floors">Мытье полов и поверхностей</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-stone-600 mb-2">
                Объем воды (в литрах)
              </label>
              <input 
                type="number"
                min="1"
                step="0.5"
                value={water}
                onChange={(e) => setWater(e.target.value === '' ? '' : Number(e.target.value))}
                className="w-full p-3 border border-stone-300 rounded-xl bg-stone-50 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                placeholder="Например: 5"
                required
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-400 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-emerald-900/30 hover:-translate-y-0.5 disabled:transform-none disabled:shadow-none flex justify-center items-center gap-2"
            >
              {isLoading ? (
                <>
                  <span className="animate-spin text-xl">⏳</span> Рассчитываем...
                </>
              ) : (
                'Рассчитать пропорции'
              )}
            </button>
          </form>

          {/* Красивый вывод ошибки, если бэкенд выключен */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 text-sm">
              ⚠️ {error}
            </div>
          )}

          {/* Результат расчета */}
          {result && !error && (
            <div className="mt-8 p-6 bg-emerald-50 rounded-2xl border border-emerald-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h4 className="text-lg font-bold text-emerald-900 mb-4">Ваш персональный эко-рецепт:</h4>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <p className="text-sm text-stone-500 mb-1">Зола (г)</p>
                  <p className="text-2xl font-black text-emerald-700">{result.ash}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <p className="text-sm text-stone-500 mb-1">Время настоя</p>
                  <p className="text-xl font-bold text-emerald-700">{result.time}</p>
                </div>
              </div>

              <div className="text-sm text-stone-700 whitespace-pre-line">
                <span className="font-bold block mb-2">Инструкция:</span>
                {result.steps}
              </div>
            </div>
          )}
        </section>

      </main>
    </div>
  );
}