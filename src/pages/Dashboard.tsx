// import React, { useState } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Progress } from '@/components/ui/progress';
// import { ExcelUpload } from '@/components/ui/excel-upload';
// import { DataTable } from '@/components/ui/data-table';
// import { EnhancedCharts } from '@/components/ui/enhanced-charts';
// import {
//   LineChart,
//   Line,
//   AreaChart,
//   Area,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
// } from 'recharts';
// import {
//   TrendingUp,
//   TrendingDown,
//   DollarSign,
//   Users,
//   ShoppingCart,
//   Activity,
//   Upload,
//   BarChart3,
//   PieChart as PieChartIcon,
//   LineChart as LineChartIcon,
//   Table as TableIcon,
// } from 'lucide-react';

// // Mock data for the dashboard
// const mockSalesData = [
//   { name: 'Jan', total: 4000, sales: 4200, predictions: 4100 },
//   { name: 'Feb', total: 3000, sales: 3100, predictions: 3200 },
//   { name: 'Mar', total: 5000, sales: 5300, predictions: 5100 },
//   { name: 'Apr', total: 4500, sales: 4800, predictions: 4700 },
//   { name: 'May', total: 6000, sales: 6200, predictions: 6100 },
//   { name: 'Jun', total: 5500, sales: 5800, predictions: 5700 },
// ];

// const mockPieData = [
//   { name: 'Desktop', value: 4000 },
//   { name: 'Mobile', value: 3000 },
//   { name: 'Tablet', value: 2000 },
//   { name: 'Other', value: 1000 },
// ];

// const stockPredictions = [
//   { symbol: 'AAPL', name: 'Apple Inc.', predicted: 175.50, change: 2.5 },
//   { symbol: 'GOOGL', name: 'Alphabet Inc.', predicted: 2850.00, change: -1.2 },
//   { symbol: 'MSFT', name: 'Microsoft Corp.', predicted: 340.00, change: 3.1 },
//   { symbol: 'TSLA', name: 'Tesla Inc.', predicted: 820.00, change: -2.8 },
// ];

// const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--success))', 'hsl(var(--warning))'];

// const Dashboard = () => {
//   const [importedData, setImportedData] = useState<any[]>([]);
//   const [selectedChartType, setSelectedChartType] = useState<'line' | 'area' | 'bar' | 'pie'>('line');
//   const [importedFilename, setImportedFilename] = useState<string>('');

//   const handleDataImport = (data: any[], filename?: string) => {
//     setImportedData(data);
//     setImportedFilename(filename || '');
//   };

//   const handleClearData = () => {
//     setImportedData([]);
//     setImportedFilename('');
//   };

//   // Convert imported data to chart format
//   const getChartData = () => {
//     if (!importedData.length) {
//       return mockSalesData.map(item => ({ name: item.name, value: item.total }));
//     }
    
//     return importedData.slice(0, 10).map((item, index) => {
//       const keys = Object.keys(item);
//       const nameKey = keys.find(key => 
//         key.toLowerCase().includes('name') || 
//         key.toLowerCase().includes('date') || 
//         key.toLowerCase().includes('period')
//       ) || keys[0];
//       const valueKey = keys.find(key => 
//         key.toLowerCase().includes('value') || 
//         key.toLowerCase().includes('amount') || 
//         key.toLowerCase().includes('price') ||
//         key.toLowerCase().includes('sales')
//       ) || keys[1];
      
//       return {
//         name: item[nameKey] || Item ${index + 1},
//         value: Number(item[valueKey]) || Math.random() * 1000,
//       };
//     });
//   };

//   return (
//     <div className="flex-1 space-y-6 p-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h2 className="text-3xl font-bold tracking-tight gradient-text">Dashboard</h2>
//           <p className="text-muted-foreground">
//             Your sales and stock prediction analytics center
//           </p>
//         </div>
//         <Badge variant="outline" className="text-success border-success">
//           Live Data
//         </Badge>
//       </div>

//       {/* KPI Cards */}
//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//         <Card className="glass-card card-3d">
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
//             <DollarSign className="h-4 w-4 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">$45,231.89</div>
//             <p className="text-xs text-muted-foreground">
//               <TrendingUp className="inline h-3 w-3 text-success mr-1" />
//               +20.1% from last month
//             </p>
//           </CardContent>
//         </Card>

//         <Card className="glass-card card-3d">
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Sales</CardTitle>
//             <ShoppingCart className="h-4 w-4 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">+2350</div>
//             <p className="text-xs text-muted-foreground">
//               <TrendingUp className="inline h-3 w-3 text-success mr-1" />
//               +180.1% from last month
//             </p>
//           </CardContent>
//         </Card>

//         <Card className="glass-card card-3d">
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Active Users</CardTitle>
//             <Users className="h-4 w-4 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">+12,234</div>
//             <p className="text-xs text-muted-foreground">
//               <TrendingUp className="inline h-3 w-3 text-success mr-1" />
//               +19% from last month
//             </p>
//           </CardContent>
//         </Card>

//         <Card className="glass-card card-3d">
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Active Now</CardTitle>
//             <Activity className="h-4 w-4 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">+573</div>
//             <p className="text-xs text-muted-foreground">
//               <TrendingDown className="inline h-3 w-3 text-destructive mr-1" />
//               -2% from last hour
//             </p>
//           </CardContent>
//         </Card>
//       </div>

//       <Tabs defaultValue="analytics" className="space-y-4">
//         <TabsList className="grid w-full grid-cols-4">
//           <TabsTrigger value="analytics" className="flex items-center gap-2">
//             <BarChart3 className="h-4 w-4" />
//             Analytics
//           </TabsTrigger>
//           <TabsTrigger value="data-import" className="flex items-center gap-2">
//             <Upload className="h-4 w-4" />
//             Data Import
//           </TabsTrigger>
//           <TabsTrigger value="visualization" className="flex items-center gap-2">
//             <LineChartIcon className="h-4 w-4" />
//             Visualization
//           </TabsTrigger>
//           <TabsTrigger value="data-table" className="flex items-center gap-2">
//             <TableIcon className="h-4 w-4" />
//             Data Table
//           </TabsTrigger>
//         </TabsList>

//         <TabsContent value="analytics" className="space-y-4">
//           <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
//             <Card className="glass-card col-span-4">
//               <CardHeader>
//                 <CardTitle>Sales Overview</CardTitle>
//                 <CardDescription>Monthly sales performance and trends</CardDescription>
//               </CardHeader>
//               <CardContent className="pl-2">
//                 <ResponsiveContainer width="100%" height={350}>
//                   <AreaChart data={mockSalesData}>
//                     <defs>
//                       <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
//                         <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
//                         <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
//                       </linearGradient>
//                     </defs>
//                     <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                     <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
//                     <YAxis stroke="hsl(var(--muted-foreground))" />
//                     <Tooltip
//                       contentStyle={{
//                         backgroundColor: 'hsl(var(--card))',
//                         border: '1px solid hsl(var(--border))',
//                         borderRadius: '6px',
//                       }}
//                     />
//                     <Area 
//                       type="monotone" 
//                       dataKey="total" 
//                       stroke="hsl(var(--primary))" 
//                       fillOpacity={1} 
//                       fill="url(#colorSales)" 
//                     />
//                   </AreaChart>
//                 </ResponsiveContainer>
//               </CardContent>
//             </Card>

//             <Card className="glass-card col-span-3">
//               <CardHeader>
//                 <CardTitle>Stock Predictions</CardTitle>
//                 <CardDescription>AI-powered stock forecasting</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-4">
//                   {stockPredictions.map((stock, index) => (
//                     <div key={index} className="flex items-center justify-between">
//                       <div className="space-y-1">
//                         <p className="text-sm font-medium leading-none">
//                           {stock.symbol}
//                         </p>
//                         <p className="text-sm text-muted-foreground">
//                           {stock.name}
//                         </p>
//                       </div>
//                       <div className="text-right">
//                         <div className="text-sm font-medium">${stock.predicted}</div>
//                         <div className={`text-xs ${
//                           stock.change > 0 ? 'text-success' : 'text-destructive'
//                         }`}>
//                           {stock.change > 0 ? '+' : ''}{stock.change}%
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//             <Card className="glass-card">
//               <CardHeader>
//                 <CardTitle>Revenue Distribution</CardTitle>
//                 <CardDescription>Revenue breakdown by category</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <PieChart>
//                     <Pie
//                       data={mockPieData}
//                       cx="50%"
//                       cy="50%"
//                       outerRadius={80}
//                       fill="hsl(var(--primary))"
//                       dataKey="value"
//                       label={({ name, percent }) => ${name} ${(percent * 100).toFixed(0)}%}
//                     >
//                       {mockPieData.map((entry, index) => (
//                         <Cell key={cell-${index}} fill={COLORS[index % COLORS.length]} />
//                       ))}
//                     </Pie>
//                     <Tooltip />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </CardContent>
//             </Card>

//             <Card className="glass-card">
//               <CardHeader>
//                 <CardTitle>Performance Metrics</CardTitle>
//                 <CardDescription>Key performance indicators</CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium">Sales Target</span>
//                     <span className="text-sm text-muted-foreground">85%</span>
//                   </div>
//                   <Progress value={85} className="h-2" />
//                 </div>
//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium">Customer Satisfaction</span>
//                     <span className="text-sm text-muted-foreground">92%</span>
//                   </div>
//                   <Progress value={92} className="h-2" />
//                 </div>
//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-medium">Market Share</span>
//                     <span className="text-sm text-muted-foreground">67%</span>
//                   </div>
//                   <Progress value={67} className="h-2" />
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="glass-card">
//               <CardHeader>
//                 <CardTitle>Monthly Growth</CardTitle>
//                 <CardDescription>Month over month growth rate</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <BarChart data={mockSalesData}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                     <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
//                     <YAxis stroke="hsl(var(--muted-foreground))" />
//                     <Tooltip
//                       contentStyle={{
//                         backgroundColor: 'hsl(var(--card))',
//                         border: '1px solid hsl(var(--border))',
//                         borderRadius: '6px',
//                       }}
//                     />
//                     <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </CardContent>
//             </Card>
//           </div>
//         </TabsContent>

//         <TabsContent value="data-import" className="space-y-6">
//           <div className="grid gap-6">
//             <ExcelUpload 
//               onDataImport={handleDataImport}
//               onClearData={handleClearData}
//               currentDataCount={importedData.length}
//               currentFilename={importedFilename}
//             />
            
//             {importedData.length > 0 && (
//               <>
//                 <Card className="glass-card">
//                   <CardHeader>
//                     <CardTitle className="flex items-center justify-between">
//                       Data Summary
//                       <Badge variant="outline">{importedFilename}</Badge>
//                     </CardTitle>
//                     <CardDescription>Overview of your imported spreadsheet data</CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                       <div className="text-center p-4 bg-muted/50 rounded-lg">
//                         <div className="text-2xl font-bold text-primary">{importedData.length}</div>
//                         <div className="text-sm text-muted-foreground">Total Rows</div>
//                       </div>
//                       <div className="text-center p-4 bg-muted/50 rounded-lg">
//                         <div className="text-2xl font-bold text-accent">{Object.keys(importedData[0] || {}).length}</div>
//                         <div className="text-sm text-muted-foreground">Columns</div>
//                       </div>
//                       <div className="text-center p-4 bg-muted/50 rounded-lg">
//                         <div className="text-2xl font-bold text-success">
//                           {Object.keys(importedData[0] || {}).filter(key => 
//                             importedData.some(row => !isNaN(Number(row[key])))
//                           ).length}
//                         </div>
//                         <div className="text-sm text-muted-foreground">Numeric Columns</div>
//                       </div>
//                       <div className="text-center p-4 bg-muted/50 rounded-lg">
//                         <div className="text-2xl font-bold text-warning">
//                           {(new Blob([JSON.stringify(importedData)]).size / 1024).toFixed(1)}KB
//                         </div>
//                         <div className="text-sm text-muted-foreground">Data Size</div>
//                       </div>
//                     </div>

//                     {importedData.length > 0 && (
//                       <div className="mt-6 space-y-3">
//                         <h4 className="font-semibold">Column Details:</h4>
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                           {Object.keys(importedData[0]).map((key) => {
//                             const numericValues = importedData.filter(row => !isNaN(Number(row[key]))).length;
//                             const uniqueValues = new Set(importedData.map(row => row[key])).size;
                            
//                             return (
//                               <div key={key} className="p-3 border border-border/50 rounded-lg">
//                                 <div className="flex items-center justify-between mb-2">
//                                   <span className="font-medium">{key}</span>
//                                   <Badge variant={numericValues > 0 ? "default" : "secondary"} className="text-xs">
//                                     {numericValues > 0 ? "Numeric" : "Text"}
//                                   </Badge>
//                                 </div>
//                                 <div className="text-sm text-muted-foreground">
//                                   {uniqueValues} unique values • {numericValues} numeric
//                                 </div>
//                               </div>
//                             );
//                           })}
//                         </div>
//                       </div>
//                     )}
//                   </CardContent>
//                 </Card>

//                 <DataTable 
//                   data={importedData} 
//                   title="Spreadsheet Data View"
//                 />
//               </>
//             )}
//           </div>
//         </TabsContent>

//         <TabsContent value="visualization" className="space-y-4">
//           <div className="flex items-center space-x-2 mb-4">
//             <span className="text-sm font-medium">Chart Type:</span>
//             <Tabs value={selectedChartType} onValueChange={(value) => setSelectedChartType(value as any)}>
//               <TabsList>
//                 <TabsTrigger value="line">Line</TabsTrigger>
//                 <TabsTrigger value="area">Area</TabsTrigger>
//                 <TabsTrigger value="bar">Bar</TabsTrigger>
//                 <TabsTrigger value="pie">Pie</TabsTrigger>
//               </TabsList>
//             </Tabs>
//           </div>
          
//           <EnhancedCharts 
//             data={getChartData()} 
//             title={importedData.length > 0 ? "Imported Data Visualization" : "Sample Data Visualization"}
//             type={selectedChartType}
//           />
//         </TabsContent>

//         <TabsContent value="data-table" className="space-y-4">
//           <DataTable 
//             data={importedData.length > 0 ? importedData : mockSalesData} 
//             title={importedData.length > 0 ? "Imported Data" : "Sample Sales Data"}
//           />
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// };

// export default Dashboard;



import React from 'react';

/**
 * A React component that embeds the Python Streamlit dashboard.
 * This component uses an iframe to display the content from the
 * Streamlit server, making it appear as a seamless part of the React application.
 */
const Dashboard = () => {
  // The URL where your Streamlit app is running.
  // Make sure this matches the port you use in the terminal.
  const streamlitAppUrl = "http://localhost:8501";

  return (
    <div style={{
      width: '100%',
      height: 'calc(100vh - 50px)', // Adjust height to fit your layout, subtracting nav height
      padding: '0',
      margin: '0',
      overflow: 'hidden', // Hide scrollbars from the container
    }}>
      <iframe
        src={streamlitAppUrl}
        style={{
          width: '100%',
          height: '100%',
          border: 'none', // Remove the default iframe border
        }}
        title="NexGen Analytics Dashboard"
      />
    </div>
  );
};

export default Dashboard;