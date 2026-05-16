import React, { useState, useEffect } from 'react';
import { 
  Fingerprint, Home, ShoppingBag, Utensils, User, 
  LayoutDashboard, Users, ClipboardList, Factory, 
  BarChart2, Settings, FileText, HandCoins, 
  ChevronRight, CreditCard, UserCheck, Camera, Calendar,
  ChevronLeft
} from 'lucide-react';

const Dashboard = () => {
  // === ESTADOS DEL BACKEND ===
  // Aquí almacenaremos la información que venga de la API
  const [stats, setStats] = useState({
    totalRecargas: 0,
    totalVentas: 0,
    totalUsuarios: 6,
    enrolamientoBiometria: 0,
    enrolamientoFacial: 0
  });

  const [isLoading, setIsLoading] = useState(true);

  // === CONEXIÓN AL BACKEND ===
  useEffect(() => {
    // Aquí es donde conectarás tu API. 
    // Ejemplo de cómo se vería la petición real:
    /*
    const fetchDashboardData = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/dashboard-stats/');
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error("Error cargando datos:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
    */

    // Simulador de carga de API por ahora:
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  // Menú lateral de navegación
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, active: true },
    { name: 'Usuarios', icon: Users },
    { name: 'Inventario', icon: ClipboardList },
    { name: 'Producción', icon: Factory },
    { name: 'Reportes', icon: BarChart2 },
    { name: 'Configuración', icon: Settings },
    { name: 'Nómina', icon: FileText },
    { name: 'Desembolsos', icon: HandCoins },
  ];

  return (
    <div className="flex h-screen bg-[#F3F4F6] font-sans">
      
      {/* --- SIDEBAR PRIMARIO (Azul Oscuro) --- */}
      <div className="w-20 bg-[#0c5bc6] flex flex-col items-center py-6 justify-between z-20">
        <div className="flex flex-col items-center space-y-6 w-full">
          <Fingerprint className="text-white w-10 h-10 mb-4" />
          
          <div className="bg-white p-3 rounded-lg cursor-pointer">
            <Home className="text-[#0c5bc6] w-6 h-6" />
          </div>
          <div className="bg-white/20 p-3 rounded-lg cursor-pointer hover:bg-white transition-colors group">
            <ShoppingBag className="text-white group-hover:text-[#0c5bc6] w-6 h-6" />
          </div>
          <div className="bg-white/20 p-3 rounded-lg cursor-pointer hover:bg-white transition-colors group">
            <Utensils className="text-white group-hover:text-[#0c5bc6] w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-2 rounded-lg cursor-pointer mt-auto">
          <User className="text-[#0c5bc6] w-6 h-6" />
        </div>
      </div>

      {/* --- SIDEBAR SECUNDARIO (Blanco) --- */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col relative z-10">
        <div className="p-6 flex items-center space-x-3 border-b border-gray-50 pb-8">
          <div className="w-12 h-12 rounded-full border-2 border-blue-100 flex items-center justify-center p-1">
             <div className="w-full h-full bg-blue-50 rounded-full flex items-center justify-center text-xs font-bold text-blue-600">
                LOGO
             </div>
          </div>
          <span className="text-sm font-semibold text-gray-700 tracking-wide">DEMO COLOMBIA</span>
        </div>

        <div className="p-4">
          <p className="text-xs font-semibold text-gray-400 mb-4 ml-2 tracking-wider">MENÚ</p>
          <ul className="space-y-1">
            {menuItems.map((item, index) => (
              <li key={index}>
                <a href="#" className={`flex items-center justify-between p-3 rounded-lg transition-colors ${item.active ? 'text-[#0c5bc6] bg-blue-50/50 font-medium' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}`}>
                  <div className="flex items-center space-x-3">
                    <item.icon className={`w-5 h-5 ${item.active ? 'text-[#0c5bc6]' : 'text-gray-400'}`} />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  {!item.active && <ChevronRight className="w-4 h-4 text-gray-300" />}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Botón de colapsar flotante */}
        <div className="absolute -right-3 bottom-8 bg-[#0c5bc6] text-white p-1.5 rounded-md cursor-pointer shadow-md">
          <ChevronLeft className="w-4 h-4" />
        </div>
      </div>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <div className="flex-1 overflow-y-auto p-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
          
          <div className="flex items-center space-x-4">
            <div className="flex bg-white rounded-lg shadow-sm border border-gray-100 p-1">
              <button className="px-4 py-1.5 text-sm text-gray-500 hover:text-gray-700 rounded-md">Hoy</button>
              <button className="px-4 py-1.5 text-sm bg-blue-50 text-[#0c5bc6] font-medium rounded-md">Mes</button>
              <button className="px-4 py-1.5 text-sm text-gray-500 hover:text-gray-700 rounded-md">Año</button>
            </div>
            <button className="p-2 bg-white rounded-lg shadow-sm border border-gray-100 text-gray-400 hover:text-gray-600">
              <Calendar className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tarjetas Superiores */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
          {/* Tarjeta 1: Recargas */}
          <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] flex flex-col justify-between h-40 border border-gray-50">
            <div>
              <CreditCard className="text-blue-400 w-8 h-8 mb-3" />
              <h3 className="text-[#0c5bc6] font-medium text-lg">Recargas</h3>
              <p className="text-gray-400 text-xs mt-1">Total Recargas</p>
            </div>
            <div className="flex justify-between items-end">
              <span className="text-xl font-bold text-gray-800">${isLoading ? '...' : stats.totalRecargas}</span>
              <button className="bg-blue-100 p-1.5 rounded-full text-[#0c5bc6] hover:bg-blue-200">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tarjeta 2: Mis Ventas */}
          <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] flex flex-col justify-between h-40 border border-gray-50">
            <div>
              <BarChart2 className="text-blue-400 w-8 h-8 mb-3" />
              <h3 className="text-[#0c5bc6] font-medium text-lg">Mis Ventas</h3>
              <p className="text-gray-400 text-xs mt-1">Total Ventas</p>
            </div>
            <div className="flex justify-between items-end">
              <span className="text-xl font-bold text-gray-800">${isLoading ? '...' : stats.totalVentas}</span>
              <button className="bg-blue-100 p-1.5 rounded-full text-[#0c5bc6] hover:bg-blue-200">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tarjeta 3: Mis Usuarios */}
          <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] flex flex-col justify-between h-40 border border-gray-50">
            <div>
              <Users className="text-blue-400 w-8 h-8 mb-3" />
              <h3 className="text-[#0c5bc6] font-medium text-lg">Mis Usuarios</h3>
              <p className="text-gray-400 text-xs mt-1">Total Usuarios</p>
            </div>
            <div className="flex justify-between items-end">
              <span className="text-xl font-bold text-gray-800">{isLoading ? '...' : stats.totalUsuarios}</span>
              <button className="bg-blue-100 p-1.5 rounded-full text-[#0c5bc6] hover:bg-blue-200">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tarjeta 4: Enrolamiento */}
          <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] flex flex-col justify-between h-40 border border-gray-50 relative overflow-hidden">
            <div className="flex items-center space-x-2 mb-4">
              <UserCheck className="text-[#0c5bc6] w-6 h-6" />
              <h3 className="text-[#0c5bc6] font-medium text-lg">Enrolamiento</h3>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-auto">
              <div>
                <div className="flex items-center space-x-1.5 mb-1 text-gray-400">
                  <Fingerprint className="w-4 h-4" />
                  <span className="text-xs">Biometría</span>
                </div>
                <span className="text-xl font-bold text-gray-800">{isLoading ? '...' : stats.enrolamientoBiometria}</span>
              </div>
              <div>
                <div className="flex items-center space-x-1.5 mb-1 text-gray-400">
                  <Camera className="w-4 h-4 text-[#0c5bc6]" />
                  <span className="text-xs">Facial</span>
                </div>
                <span className="text-xl font-bold text-gray-800">{isLoading ? '...' : stats.enrolamientoFacial}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Sección de Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Gráfico 1 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80">
            <h3 className="text-gray-800 font-medium mb-6">Reporte de Recargas</h3>
            {/* Placeholder del gráfico para montar Chart.js o Recharts después */}
            <div className="relative h-48 w-full flex flex-col justify-between text-xs text-gray-400">
              {[5, 4, 3, 2, 1].map((num) => (
                <div key={num} className="flex items-center w-full">
                  <span className="w-6">${num}</span>
                  <div className="flex-1 h-[1px] bg-gray-100 ml-2"></div>
                </div>
              ))}
              <div className="absolute inset-0 ml-8 bg-gray-50/50 rounded-sm"></div>
            </div>
          </div>

          {/* Gráfico 2 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80">
            <h3 className="text-gray-800 font-medium mb-6">Reporte de Ventas</h3>
            {/* Placeholder del gráfico */}
            <div className="relative h-48 w-full flex flex-col justify-between text-xs text-gray-400">
              {[5, 4, 3, 2, 1].map((num) => (
                <div key={num} className="flex items-center w-full">
                  <span className="w-6">${num}</span>
                  <div className="flex-1 h-[1px] bg-gray-100 ml-2"></div>
                </div>
              ))}
              <div className="absolute inset-0 ml-8 bg-gray-50/50 rounded-sm"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;