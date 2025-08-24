import React, { useRef, useState } from 'react';
import { FileUp, Image, FileText, Paperclip } from 'lucide-react';

interface FileUploadProps {
  onFileAnalysis: (result: string) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileAnalysis }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);

    try {
      // Simulate file analysis
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      let analysisResult = '';
      
      if (file.type.startsWith('image/')) {
        analysisResult = `Image Analysis: "${file.name}"\n\nI can see this is an image file (${file.type}). In a real implementation, I would analyze the content of this image and provide insights about what's in it. The image appears to be ${Math.round(file.size / 1024)} KB in size.`;
      } else if (file.type === 'application/pdf' || file.type.includes('text')) {
        analysisResult = `Document Analysis: "${file.name}"\n\nThis appears to be a document file (${file.type}). In a real implementation, I would extract and analyze the text content from this document. The file is approximately ${Math.round(file.size / 1024)} KB in size.`;
      } else {
        analysisResult = `File Analysis: "${file.name}"\n\nI've received your file (${file.type}). In a real implementation, I would process this file type appropriately. The file size is ${Math.round(file.size / 1024)} KB.`;
      }
      
      onFileAnalysis(analysisResult);
    } catch (error) {
      console.error('Error processing file:', error);
      onFileAnalysis('Sorry, there was an error processing your file. Please try again.');
    } finally {
      setIsProcessing(false);
      // Reset the input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*,application/pdf,text/*"
      />
      <button
        onClick={handleButtonClick}
        disabled={isProcessing}
        className={`p-2 rounded-full ${isProcessing ? 'bg-gray-400' : 'bg-gray-200 text-gray-700 hover:opacity-90'} transition-colors`}
        title="Upload file for analysis"
      >
        {isProcessing ? (
          <div className="animate-spin h-5 w-5 border-2 border-gray-700 border-t-transparent rounded-full" />
        ) : (
          <Paperclip size={20} />
        )}
      </button>
    </>
  );
};

export default FileUpload;