import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
  fontFamily: 'Inter, sans-serif',
});

const MermaidDiagram = ({ chart, id }) => {
  const containerRef = useRef(null);
  const [svgContent, setSvgContent] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    const renderDiagram = async () => {
      try {
        if (!chart) return;
        
        // Use a unique ID for each diagram instance
        const uniqueId = `mermaid-${id}-${Math.random().toString(36).substr(2, 9)}`;
        
        // Render the diagram to SVG string
        const { svg } = await mermaid.render(uniqueId, chart);
        
        if (isMounted) {
          setSvgContent(svg);
          setError(false);
        }
      } catch (err) {
        console.error('Failed to render Mermaid diagram:', err);
        if (isMounted) {
          setError(true);
        }
      }
    };

    renderDiagram();

    return () => {
      isMounted = false;
    };
  }, [chart, id]);

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
        Gagal memuat diagram. Format markdown mungkin tidak valid.
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="w-full overflow-x-auto overflow-y-hidden flex justify-center py-4 my-2 rounded-xl bg-white border border-gray-100 shadow-inner"
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
};

export default MermaidDiagram;
