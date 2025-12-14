import React, { useRef, useState } from 'react';
import { Upload, FileSpreadsheet, Download, Trash2, FileX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import * as XLSX from 'xlsx';

interface ExcelUploadProps {
  onDataImport: (data: any[], filename?: string) => void;
  onClearData?: () => void;
  currentDataCount?: number;
  currentFilename?: string;
}

export const ExcelUpload: React.FC<ExcelUploadProps> = ({ 
  onDataImport, 
  onClearData,
  currentDataCount = 0,
  currentFilename
}) => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    const reader = new FileReader();
    
    reader.onprogress = (e) => {
      if (e.lengthComputable) {
        const progress = (e.loaded / e.total) * 100;
        setUploadProgress(progress);
      }
    };

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        // Simulate processing time for better UX
        setTimeout(() => {
          onDataImport(jsonData, file.name);
          setIsUploading(false);
          setUploadProgress(0);
          toast({
            title: "Success!",
            description: `Imported ${jsonData.length} rows from ${file.name}`,
          });
        }, 500);
      } catch (error) {
        setIsUploading(false);
        setUploadProgress(0);
        toast({
          title: "Error",
          description: "Failed to read Excel file. Please check the format.",
          variant: "destructive",
        });
      }
    };

    reader.onerror = () => {
      setIsUploading(false);
      setUploadProgress(0);
      toast({
        title: "Error",
        description: "Failed to read file. Please try again.",
        variant: "destructive",
      });
    };

    reader.readAsArrayBuffer(file);
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const downloadTemplate = () => {
    const templateData = [
      { Name: 'Product A', Price: 100, Quantity: 50, Category: 'Electronics' },
      { Name: 'Product B', Price: 200, Quantity: 30, Category: 'Clothing' },
      { Name: 'Product C', Price: 150, Quantity: 25, Category: 'Books' },
    ];

    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template');
    XLSX.writeFile(wb, 'excel_template.xlsx');

    toast({
      title: "Template Downloaded",
      description: "Use this template to format your data correctly.",
    });
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5" />
            Excel Data Import
          </div>
          {currentDataCount > 0 && (
            <Badge variant="secondary" className="ml-2">
              {currentDataCount} rows loaded
            </Badge>
          )}
        </CardTitle>
        <CardDescription>
          Upload Excel files (.xlsx, .xls) to import and visualize your data
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentDataCount > 0 && currentFilename ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-medium">{currentFilename}</p>
                  <p className="text-sm text-muted-foreground">
                    {currentDataCount} rows imported
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={triggerFileInput} variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Replace
                </Button>
                {onClearData && (
                  <Button onClick={onClearData} variant="outline" size="sm">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear
                  </Button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-border/50 rounded-lg">
              {isUploading ? (
                <div className="flex flex-col items-center space-y-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                  <div className="w-64">
                    <Progress value={uploadProgress} className="h-2" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Processing your Excel file...
                  </p>
                </div>
              ) : (
                <>
                  <Upload className="h-12 w-12 text-muted-foreground mb-4" />
                  <Button onClick={triggerFileInput} className="btn-primary">
                    <Upload className="h-4 w-4 mr-2" />
                    Choose Excel File
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    Supports .xlsx and .xls formats (Max 10MB)
                  </p>
                </>
              )}
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <p className="text-sm text-muted-foreground">
                Need help formatting your data?
              </p>
              <Button onClick={downloadTemplate} variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download Template
              </Button>
            </div>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileUpload}
          className="hidden"
          disabled={isUploading}
        />
      </CardContent>
    </Card>
  );
};