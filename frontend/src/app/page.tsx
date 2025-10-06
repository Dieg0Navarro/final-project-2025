// in frontend/src/app/page.tsx
'use client';
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header"; // <-- Import the new complete Header
import MetricCard from "@/components/MetricCard";
import RightSidebar from "@/components/RightSidebar";

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header />
        {/* Added overflow-y-auto to the main content area for scrolling */}
        <div className="flex-1 p-6 overflow-y-auto">
            {/* Added animate-fade-in for a smooth entrance */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
                <MetricCard title="Total Eventos Riesgosos" value="15" comparison="+11.02% vs. LM" comparisonColor="green" />
                <MetricCard title="Incidentes Activos" value="3" comparison="-2.45% vs. LM" comparisonColor="red" />
                <MetricCard title="Eventos Pendientes" value="10" comparison="+15.83% vs. LM" comparisonColor="green" />
                <MetricCard title="Usuarios Activos" value="300" comparison="" comparisonColor="green" />
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
                {/* Ensure both chart containers have the bg-card class */}
                <div className="bg-card p-6 rounded-lg min-h-[300px]">
                    <h2 className="text-lg font-semibold text-primary-text">Evolución de Incidentes</h2>
                    <p className="text-secondary-text">[Line chart placeholder]</p>
                </div>
                <div className="bg-card p-6 rounded-lg min-h-[300px]">
                    <h2 className="text-lg font-semibold text-primary-text">Incidentes por Área</h2>
                    <p className="text-secondary-text">[Bar chart placeholder]</p>
                </div>
            </div>
        </div>
      </main>
      <RightSidebar />
    </div>
  );
}