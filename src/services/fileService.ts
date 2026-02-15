export const fileService = {
  upload: async (file: File): Promise<{ url: string; name: string; type: string; size: number }> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // In a real app, this would return the URL from the server (e.g. S3, Cloudinary)
    // For now, we'll create a local object URL to simulate a successful upload
    // Note: URL.createObjectURL creates a blob: URL which is temporary. 
    // In production, this must be a persistent URL.
    const url = typeof window !== 'undefined' ? URL.createObjectURL(file) : '';
    
    return {
      url,
      name: file.name,
      type: file.type,
      size: file.size
    };
  },

  extractText: async (file: File): Promise<string> => {
    // Simulate API call for text extraction
    await new Promise((resolve) => setTimeout(resolve, 2500));
    
    // Return mock extracted content based on file type
    const fileName = file.name;
    const fileType = file.type;
    
    if (fileType.includes('pdf')) {
      return `<h2>Extracted from ${fileName}</h2>
<p>This is simulated content extracted from the PDF file you uploaded.</p>
<ul>
  <li><strong>Key Concept 1:</strong> Important takeaway from the document.</li>
  <li><strong>Key Concept 2:</strong> Another critical point discussed in the text.</li>
  <li><strong>Analysis:</strong> Deep dive into the subject matter found in the file.</li>
</ul>
<blockquote>"This is a key quote found within the document that highlights the main argument."</blockquote>
<p>The extraction process preserves formatting like <strong>bold text</strong> and <em>italics</em> where possible.</p>`;
    } else {
       return `<h2>Extracted from ${fileName}</h2>
<p>This is simulated content extracted from the document.</p>
<p><strong>Summary:</strong> The document covers several topics related to the course material.</p>
<p>Detailed notes would appear here after processing the uploaded file.</p>`;
    }
  }
};
