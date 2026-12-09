export function StatCard({label, value}: {label: string; value: number}){
    return (
      <div className="p-3 h-full w-full border bg-chart-1">
        <p className="text-2xl">{value}</p>
        <p>{label}</p>
      </div>
    );
}