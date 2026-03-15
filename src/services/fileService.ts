import { api } from "@/lib/api";

export const fileService = {
  upload: async (
    file: File
  ): Promise<{ url: string; name: string; type: string; size: number }> => {
    const formData = new FormData();
    formData.append("file", file);

    let fileTypeCategory = "documents";
    if (file.type.startsWith("image/")) {
      fileTypeCategory = "images";
    } else if (file.type.startsWith("video/")) {
      fileTypeCategory = "videos";
    } else if (file.type === "application/pdf" || file.name.endsWith(".pdf") || file.name.endsWith(".docx")) {
      fileTypeCategory = "documents";
    }

    const response = await api.post(`/files/upload/${fileTypeCategory}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    let url = "";
    if (typeof response.data === "string") {
      url = response.data;
    } else if (response.data?.url) {
      url = response.data.url;
    } else if (response.data?.data?.url) {
      url = response.data.data.url;
    } else if (response.data?.filename) {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3002/api/v1";
      url = `${baseUrl}/files/${fileTypeCategory}/${response.data.filename}`;
    } else if (response.data?.data?.filename) {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3002/api/v1";
      url = `${baseUrl}/files/${fileTypeCategory}/${response.data.data.filename}`;
    } else {
      url = response.data?.fileUrl || response.data?.data?.fileUrl || "";
    }

    return {
      url,
      name: file.name,
      type: file.type,
      size: file.size,
    };
  },

  extractText: async (file: File): Promise<string> => {
    try {
      // 🔒 File size protection (10MB)
      if (file.size > 10 * 1024 * 1024) {
        throw new Error("File too large. Maximum size is 10MB.");
      }

      if (file.type === "application/pdf") {
        const pdfjsLib = await import("pdfjs-dist");

        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

        const arrayBuffer = await file.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;

        const maxPages = 30;
        const pagesToProcess = Math.min(pdf.numPages, maxPages);

        let fullMarkdown = "";

        for (let pageNumber = 1; pageNumber <= pagesToProcess; pageNumber++) {
          const page = await pdf.getPage(pageNumber);
          const textContent = await page.getTextContent();
          const styles = textContent.styles;

          const yTolerance = 5;
          const lines: { y: number; items: any[] }[] = [];

          const findLine = (y: number) =>
            lines.find((line) => Math.abs(line.y - y) < yTolerance);

          textContent.items.forEach((item: any) => {
            const y = item.transform[5];
            let line = findLine(y);
            if (!line) {
              line = { y, items: [] };
              lines.push(line);
            }
            line.items.push({
              str: item.str,
              x: item.transform[4],
              width: item.width,
              height: item.height || item.transform[3],
              fontName: item.fontName,
            });
          });

          // Sort lines top-to-bottom
          lines.sort((a, b) => b.y - a.y);

          // Sort items left-to-right
          lines.forEach((line) =>
            line.items.sort((a, b) => a.x - b.x)
          );

          // Calculate base height
          const heightFreq: Record<number, number> = {};
          lines.forEach((line) => {
            line.items.forEach((item) => {
              const h = Math.round(item.height);
              if (h > 0) heightFreq[h] = (heightFreq[h] || 0) + 1;
            });
          });

          const baseHeight = Number(
            Object.keys(heightFreq).reduce((a, b) =>
              heightFreq[Number(a)] > heightFreq[Number(b)] ? a : b
            )
          );

          let pageMarkdown = "";
          let currentParagraph = "";
          let lastLineY = -1;

          for (const line of lines) {
            const textItems = line.items.filter(
              (i) => i.str.trim().length > 0
            );

            if (textItems.length === 0) continue;

            const fullText = textItems.map((i) => i.str).join(" ").trim();

            const avgHeight =
              textItems.reduce((sum, i) => sum + i.height, 0) /
              textItems.length;

            const boldCount = textItems.filter((item) => {
              const styleObj = styles[item.fontName] || {};
              const fontName = (
                styleObj.fontFamily ||
                item.fontName ||
                ""
              ).toLowerCase();
              return (
                fontName.includes("bold") ||
                fontName.includes("black") ||
                fontName.includes("heavy")
              );
            }).length;

            const boldRatio = boldCount / textItems.length;

            const uppercaseRatio =
              fullText.replace(/[^A-Z]/g, "").length /
              (fullText.length || 1);

            const isNumberedHeading =
              /^\d+(\.\d+)*\s/.test(fullText);

            const isLarge = avgHeight > baseHeight * 1.2;
            const isBold = boldRatio > 0.6;
            const isMostlyUppercase = uppercaseRatio > 0.6;
            const isShortLine = fullText.length < 80;

            const isHeading =
              (isLarge && isBold) ||
              (isLarge && isShortLine) ||
              (isBold && isMostlyUppercase) ||
              isNumberedHeading;

            let headingLevel = 3;
            if (avgHeight > baseHeight * 1.8) headingLevel = 1;
            else if (avgHeight > baseHeight * 1.4)
              headingLevel = 2;

            const isBullet =
              /^[•\-–]\s/.test(fullText);

            if (lastLineY !== -1) {
              const verticalGap = Math.abs(line.y - lastLineY);
              if (verticalGap > baseHeight * 1.6) {
                if (currentParagraph) {
                  pageMarkdown += `${currentParagraph}\n\n`;
                  currentParagraph = "";
                }
              } else {
                if (
                  currentParagraph &&
                  !currentParagraph.endsWith(" ")
                ) {
                  if (currentParagraph.endsWith("-")) {
                    currentParagraph =
                      currentParagraph.slice(0, -1);
                  } else {
                    currentParagraph += " ";
                  }
                }
              }
            }

            if (isHeading) {
              if (currentParagraph) {
                pageMarkdown += `${currentParagraph}\n\n`;
                currentParagraph = "";
              }

              pageMarkdown += `${"#".repeat(
                headingLevel
              )} ${fullText}\n\n`;
            } else if (isBullet) {
              if (currentParagraph) {
                pageMarkdown += `${currentParagraph}\n\n`;
                currentParagraph = "";
              }

              const cleaned = fullText.replace(
                /^[•\-–]\s/,
                ""
              );
              pageMarkdown += `- ${cleaned}\n`;
            } else {
              currentParagraph += fullText;
            }

            lastLineY = line.y;
          }

          if (currentParagraph) {
            pageMarkdown += `${currentParagraph}\n\n`;
          }

          fullMarkdown += `## Page ${pageNumber}\n\n${pageMarkdown}`;
        }

        return `# Extracted from ${file.name}\n\n${fullMarkdown}`;
      }

      // DOCX
      if (
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        file.name.endsWith(".docx")
      ) {
        const mammoth = await import("mammoth");
        const TurndownService =
          (await import("turndown")).default;

        const arrayBuffer = await file.arrayBuffer();
        const result =
          await mammoth.convertToHtml({ arrayBuffer });

        const turndownService = new TurndownService();
        const markdown =
          turndownService.turndown(result.value);

        return `# Extracted from ${file.name}\n\n${markdown}`;
      }
    } catch (error) {
      console.error("Extraction failed:", error);
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));

    return `# Extracted from ${file.name} (Mock)

There was an issue processing this file locally.
Please ensure it is a valid PDF or DOCX under 10MB.`;
  },
};
