import React from 'react';
import '../styles/main.scss';

const ColorTest: React.FC = () => {
  return (
    <div className="p-8 space-y-4 bg-white rounded-xl shadow-lg border">
      <h2 className="text-2xl font-bold text-dark mb-4">🎨 Color System Test</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-primary p-4 rounded-lg text-white text-center">
          <div className="font-bold">Primary</div>
          <div className="text-sm opacity-90">#F04770</div>
        </div>
        
        <div className="bg-secondary p-4 rounded-lg text-white text-center">
          <div className="font-bold">Secondary</div>
          <div className="text-sm opacity-90">#F78C6A</div>
        </div>
        
        <div className="bg-accent p-4 rounded-lg text-dark text-center">
          <div className="font-bold">Accent</div>
          <div className="text-sm opacity-90">#FFD167</div>
        </div>
        
        <div className="bg-success p-4 rounded-lg text-white text-center">
          <div className="font-bold">Success</div>
          <div className="text-sm opacity-90">#06D7A0</div>
        </div>
        
        <div className="bg-info p-4 rounded-lg text-white text-center">
          <div className="font-bold">Info</div>
          <div className="text-sm opacity-90">#108AB1</div>
        </div>
        
        <div className="bg-dark p-4 rounded-lg text-white text-center">
          <div className="font-bold">Dark</div>
          <div className="text-sm opacity-90">#073A4B</div>
        </div>
      </div>
      
      <div className="mt-8">
        <h3 className="text-xl font-semibold text-dark mb-2">Text Colors</h3>
        <div className="space-y-2">
          <p className="text-primary">Primary text color</p>
          <p className="text-secondary">Secondary text color</p>
          <p className="text-accent">Accent text color</p>
          <p className="text-success">Success text color</p>
          <p className="text-info">Info text color</p>
          <p className="text-dark">Dark text color</p>
        </div>
      </div>
    </div>
  );
};

export default ColorTest;
