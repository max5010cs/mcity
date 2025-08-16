import React from 'react';
import { categories, brands } from '../data/products';
import { 
  Smartphone, 
  BatteryCharging, 
  Headphones, 
  Shield, 
  Cable, 
  Tablet,
  Filter
} from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: string;
  selectedBrand: string;
  onCategoryChange: (category: string) => void;
  onBrandChange: (brand: string) => void;
}

const iconMap: Record<string, React.ComponentType<any>> = {
  smartphone: Smartphone,
  'battery-charging': BatteryCharging,
  headphones: Headphones,
  shield: Shield,
  cable: Cable,
  tablet: Tablet,
};

export default function CategoryFilter({
  selectedCategory,
  selectedBrand,
  onCategoryChange,
  onBrandChange
}: CategoryFilterProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-50 rounded-xl">
          <Filter className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-800">Filtrlar</h3>
      </div>

      {/* Categories */}
      <div className="space-y-4 mb-8">
        <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
          Kategoriyalar
        </h4>
        <div className="space-y-2">
          <button
            onClick={() => onCategoryChange('')}
            className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center gap-3 ${
              selectedCategory === ''
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            <div className={`p-1.5 rounded-lg ${selectedCategory === '' ? 'bg-white/20' : 'bg-gray-100'}`}>
              <Smartphone className={`w-4 h-4 ${selectedCategory === '' ? 'text-white' : 'text-gray-600'}`} />
            </div>
            <span className="font-medium">Barchasi</span>
          </button>
          
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon] || Smartphone;
            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center gap-3 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <div className={`p-1.5 rounded-lg ${selectedCategory === category.id ? 'bg-white/20' : 'bg-gray-100'}`}>
                  <IconComponent className={`w-4 h-4 ${selectedCategory === category.id ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <div className="flex-1">
                  <span className="font-medium">{category.name}</span>
                  <span className={`ml-2 text-xs ${selectedCategory === category.id ? 'text-white/80' : 'text-gray-500'}`}>
                    ({category.count})
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brands */}
      <div className="space-y-4">
        <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
          Brendlar
        </h4>
        <div className="space-y-2">
          <button
            onClick={() => onBrandChange('')}
            className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-300 ${
              selectedBrand === ''
                ? 'bg-blue-50 text-blue-600 font-medium'
                : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            Barcha brendlar
          </button>
          
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => onBrandChange(brand)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-300 ${
                selectedBrand === brand
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'hover:bg-gray-50 text-gray-700'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}