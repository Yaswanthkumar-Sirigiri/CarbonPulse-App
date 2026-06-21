import React, { useState, useEffect } from 'react';
import { Car, Leaf, Flame, ShoppingBag, Trash2, Calendar, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { 
  FACTORS, 
  calculateTransportEmissions,
  calculateFoodEmissions,
  calculateEnergyEmissions,
  calculateShoppingEmissions,
  calculateWasteEmissions
} from '../../utils/carbonMath';

const categories = [
  { id: 'transportation', label: 'Transportation', icon: Car, color: 'text-blue-500 bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300 border-blue-200' },
  { id: 'food', label: 'Diet & Food', icon: Leaf, color: 'text-emerald-500 bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200' },
  { id: 'energy', label: 'Home Energy', icon: Flame, color: 'text-amber-500 bg-amber-100 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200' },
  { id: 'shopping', label: 'Shopping', icon: ShoppingBag, color: 'text-indigo-500 bg-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-300 border-indigo-200' },
  { id: 'waste', label: 'Waste Management', icon: Trash2, color: 'text-rose-500 bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300 border-rose-200' }
];

export const CarbonCalculatorForm = () => {
  const { logActivity } = useApp();
  const [activeTab, setActiveTab] = useState('transportation');
  
  // Form values
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [inputs, setInputs] = useState({
    // transport
    transportType: 'car_petrol',
    distance: 10,
    // food
    foodType: 'vegetarian',
    mealsCount: 3,
    // energy
    energyType: 'electricity',
    energyValue: 15,
    // shopping
    shoppingType: 'packaging',
    shoppingCount: 4,
    // waste
    wasteType: 'landfill',
    wasteWeight: 5
  });

  const [realtimeEmissions, setRealtimeEmissions] = useState(0);

  // Compute emissions dynamically on input change using modular utils
  useEffect(() => {
    let emissions = 0;
    if (activeTab === 'transportation') {
      emissions = calculateTransportEmissions(inputs.transportType, inputs.distance);
    } else if (activeTab === 'food') {
      emissions = calculateFoodEmissions(inputs.foodType, inputs.mealsCount);
    } else if (activeTab === 'energy') {
      emissions = calculateEnergyEmissions(inputs.energyType, inputs.energyValue);
    } else if (activeTab === 'shopping') {
      emissions = calculateShoppingEmissions(inputs.shoppingType, inputs.shoppingCount);
    } else if (activeTab === 'waste') {
      emissions = calculateWasteEmissions(inputs.wasteType, inputs.wasteWeight);
    }
    setRealtimeEmissions(emissions);
  }, [activeTab, inputs]);

  const handleInputChange = (name, value) => {
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    let typeName = '';
    let quantityValue = 0;
    let unitLabel = '';

    if (activeTab === 'transportation') {
      typeName = inputs.transportType;
      quantityValue = Number(inputs.distance);
      unitLabel = 'km';
    } else if (activeTab === 'food') {
      typeName = inputs.foodType;
      quantityValue = Number(inputs.mealsCount);
      unitLabel = 'meals';
    } else if (activeTab === 'energy') {
      typeName = inputs.energyType;
      quantityValue = Number(inputs.energyValue);
      unitLabel = inputs.energyType === 'electricity' ? 'kWh' : 'kg';
    } else if (activeTab === 'shopping') {
      typeName = inputs.shoppingType;
      quantityValue = Number(inputs.shoppingCount);
      unitLabel = 'items';
    } else if (activeTab === 'waste') {
      typeName = inputs.wasteType;
      quantityValue = Number(inputs.wasteWeight);
      unitLabel = 'kg';
    }

    const success = await logActivity({
      category: activeTab,
      type: typeName,
      value: quantityValue,
      unit: unitLabel,
      emissions: realtimeEmissions,
      date,
      notes: notes || `Logged ${activeTab} activities`
    });

    if (success) {
      setNotes('');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Category Selection Tabs & Forms */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex overflow-x-auto gap-2 p-1.5 bg-gray-100 dark:bg-gray-800/60 rounded-2xl border border-gray-200/60 dark:border-gray-700/60">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-theme ${
                  isActive
                    ? 'bg-white text-gray-800 shadow dark:bg-gray-700 dark:text-white'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-6 border border-gray-200/60 dark:border-gray-800/60">
          {/* TRANSPORTATION FORM */}
          {activeTab === 'transportation' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <Car className="w-5 h-5 text-blue-500" /> Log Commute
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="transport-type-select" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Mode of Travel</label>
                  <select
                    id="transport-type-select"
                    value={inputs.transportType}
                    onChange={(e) => handleInputChange('transportType', e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
                  >
                    <option value="car_petrol">Private Sedan (Petrol)</option>
                    <option value="car_diesel">Private Sedan (Diesel)</option>
                    <option value="car_cng">CNG Car</option>
                    <option value="car_electric">Electric Car (EV)</option>
                    <option value="public_bus">APSRTC City Bus</option>
                    <option value="electric_auto">Electric Rickshaw (Auto)</option>
                    <option value="cycle_walk">Walk / Cycle</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="distance-input" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Distance (in km)</label>
                  <input
                    id="distance-input"
                    type="number"
                    min="0.1"
                    step="any"
                    value={inputs.distance}
                    onChange={(e) => handleInputChange('distance', e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* DIET FORM */}
          {activeTab === 'food' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <Leaf className="w-5 h-5 text-emerald-500" /> Log Diet & Meals
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="food-type-select" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Diet Type</label>
                  <select
                    id="food-type-select"
                    value={inputs.foodType}
                    onChange={(e) => handleInputChange('foodType', e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
                  >
                    <option value="meat_heavy">Meat Heavy (Red meat, processed products)</option>
                    <option value="avg_meat">Average Meat (Chicken, fish, eggs)</option>
                    <option value="vegetarian">Vegetarian (Lactose-ovo, regional Pappu/veg dishes)</option>
                    <option value="vegan">Vegan (Completely plant-based, dairy-free)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="meals-count-input" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Number of Meals</label>
                  <input
                    id="meals-count-input"
                    type="number"
                    min="1"
                    value={inputs.mealsCount}
                    onChange={(e) => handleInputChange('mealsCount', e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* HOME ENERGY FORM */}
          {activeTab === 'energy' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" /> Log Home Energy
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="energy-type-select" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Utility Type</label>
                  <select
                    id="energy-type-select"
                    value={inputs.energyType}
                    onChange={(e) => handleInputChange('energyType', e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
                  >
                    <option value="electricity">Electricity Grid (kWh)</option>
                    <option value="lpg">LPG Gas Cylinder (kg)</option>
                    <option value="wood_biomass">Biomass / Firewood (kg)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="energy-value-input" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5">
                    Usage amount ({inputs.energyType === 'electricity' ? 'kWh' : 'kg'})
                  </label>
                  <input
                    id="energy-value-input"
                    type="number"
                    min="0.1"
                    step="any"
                    value={inputs.energyValue}
                    onChange={(e) => handleInputChange('energyValue', e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* SHOPPING FORM */}
          {activeTab === 'shopping' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-indigo-500" /> Log Shopping & Packaging
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="shopping-type-select" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Purchased Category</label>
                  <select
                    id="shopping-type-select"
                    value={inputs.shoppingType}
                    onChange={(e) => handleInputChange('shoppingType', e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
                  >
                    <option value="clothing">New Apparel & Clothes</option>
                    <option value="electronics">Devices & Electronics</option>
                    <option value="packaging">Plastic/Paper Wrapped Items</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="shopping-count-input" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Quantity (count)</label>
                  <input
                    id="shopping-count-input"
                    type="number"
                    min="1"
                    value={inputs.shoppingCount}
                    onChange={(e) => handleInputChange('shoppingCount', e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* WASTE FORM */}
          {activeTab === 'waste' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <Trash2 className="w-5 h-5 text-rose-500" /> Log Waste Management
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="waste-type-select" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Disposal Stream</label>
                  <select
                    id="waste-type-select"
                    value={inputs.wasteType}
                    onChange={(e) => handleInputChange('wasteType', e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
                  >
                    <option value="landfill">Mixed trash (to Municipal Landfill)</option>
                    <option value="recycled">Recyclable (Paper, cardboard, plastics, cans)</option>
                    <option value="composted">Organic waste (Backyard Composting)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="waste-weight-input" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Weight (in kg)</label>
                  <input
                    id="waste-weight-input"
                    type="number"
                    min="0.1"
                    step="any"
                    value={inputs.wasteWeight}
                    onChange={(e) => handleInputChange('wasteWeight', e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Date and Notes (Common Fields) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-150 dark:border-gray-700">
            <div>
              <label htmlFor="activity-date-input" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5 flex items-center gap-1">
                <Calendar className="w-4 h-4" /> Activity Date
              </label>
              <input
                id="activity-date-input"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
              />
            </div>

            <div>
              <label htmlFor="activity-notes-input" className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1.5 flex items-center gap-1">
                <FileText className="w-4 h-4" /> Add Remarks / Notes
              </label>
              <input
                id="activity-notes-input"
                type="text"
                placeholder="e.g. Daily commute to office, weekly grocery trip..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-forest-500 text-gray-700 dark:text-gray-200"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-forest-600 text-white font-bold rounded-xl shadow-md shadow-forest-600/20 hover:bg-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-500 transition-theme"
          >
            Log Activity to Diary
          </button>
        </form>
      </div>

      {/* Real-time Visual Feedback Area */}
      <div className="glass-card rounded-2xl p-6 border border-gray-200/60 dark:border-gray-800/60 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">Real-Time Calculator</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Emissions preview for your current inputs.</p>

          <div className="flex flex-col items-center justify-center py-10 bg-forest-50/50 dark:bg-gray-800/40 rounded-2xl border border-dashed border-forest-200 dark:border-gray-700/60 mb-6">
            <span className="text-6xl font-black text-forest-600 dark:text-forest-400 leading-none">
              {realtimeEmissions}
            </span>
            <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 mt-2 uppercase tracking-wide">
              kg CO₂ Equivalent
            </span>
          </div>

          {/* Reference stats and meters */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">How does this compare?</h4>
            
            <div>
              <div className="flex justify-between text-xs font-bold text-gray-600 dark:text-gray-300 mb-1">
                <span>Your Entry vs Daily Budget</span>
                <span>{Math.round((realtimeEmissions / 5) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-250 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    realtimeEmissions > 5 ? 'bg-rose-500' : realtimeEmissions > 2 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(100, (realtimeEmissions / 5) * 100)}%` }}
                ></div>
              </div>
              <span className="text-[10px] text-gray-400 block mt-1">Recommended daily limit is 5 kg CO₂.</span>
            </div>

            <div className="pt-4 border-t border-gray-150 dark:border-gray-700 space-y-2.5">
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>India Average Daily Footprint:</span>
                <span className="font-semibold text-gray-700 dark:text-gray-300">~5.2 kg</span>
              </div>
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>US Average Daily Footprint:</span>
                <span className="font-semibold text-gray-700 dark:text-gray-300">~44 kg</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl dark:bg-emerald-950/20 dark:text-emerald-300 dark:border-emerald-900/50 mt-6">
          <p className="text-xs font-medium leading-relaxed">
            🌿 <b>Pro Tip:</b> Swapping standard commutes to EV/public transport and choosing a plant-based diet helps maintain a high Eco-Score!
          </p>
        </div>
      </div>
    </div>
  );
};
