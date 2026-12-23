
/*
  With Love and Gratitude
  Christmas 2026 / New Year 2027 Keepsake Card.

  PNG: Generated using the Canvas API.
  PDF: Uses the browser's print-to-PDF facility.
*/

const photo = document.querySelector("#keepsake-photo");
const pngButton = document.querySelector("#download-card-png");
const pdfButton = document.querySelector("#download-card-pdf");
const status = document.querySelector("#keepsake-status");

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 1680;

function setStatus(message) {
  if (status) {
    status.textContent = message;
  }
}

function waitForPhoto() {
  return new Promise((resolve, reject) => {
    if (photo.complete && photo.naturalWidth > 0) {
      resolve();
      return;
    }

    photo.addEventListener("load", resolve, { once: true });

    photo.addEventListener(
      "error",
      () => reject(new Error("Linda's photograph could not be loaded.")),
      { once: true }
    );
  });
}

function drawPhoto(ctx, image) {
  const size = 480;
  const x = (CANVAS_WIDTH - size) / 2;
  const y = 420;

  ctx.save();

  ctx.beginPath();
  ctx.roundRect(x, y, size, size, 12);
  ctx.clip();

  // Preserve the photograph's original proportions.
  const imageRatio = image.naturalWidth / image.naturalHeight;

  let sourceX = 0;
  let sourceY = 0;
  let sourceWidth = image.naturalWidth;
  let sourceHeight = image.naturalHeight;

  if (imageRatio > 1) {
    sourceWidth = image.naturalHeight;
    sourceX = (image.naturalWidth - sourceWidth) / 2;
  } else if (imageRatio < 1) {
    sourceHeight = image.naturalWidth;
    sourceY = (image.naturalHeight - sourceHeight) / 2;
  }

  ctx.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    x,
    y,
    size,
    size
  );

  ctx.restore();

  ctx.strokeStyle = "#c9a86a";
  ctx.lineWidth = 4;

  ctx.beginPath();
  ctx.roundRect(x, y, size, size, 12);
  ctx.stroke();
}

function createCardCanvas() {
  const canvas = document.createElement("canvas");

  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Canvas is not supported by this browser.");
  }

  // Background
  ctx.fillStyle = "#102d25";
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Outer border
  ctx.strokeStyle = "#c9a86a";
  ctx.lineWidth = 4;
  ctx.strokeRect(35, 35, CANVAS_WIDTH - 70, CANVAS_HEIGHT - 70);

  // Inner border
  ctx.strokeStyle = "rgba(201, 168, 106, 0.4)";
  ctx.lineWidth = 2;
  ctx.strokeRect(55, 55, CANVAS_WIDTH - 110, CANVAS_HEIGHT - 110);

  ctx.textAlign = "center";

  // Top heading
  ctx.fillStyle = "#d9c18e";
  ctx.font = "600 24px Arial, sans-serif";
  ctx.fillText("A SPECIAL CHRISTMAS WISH", 600, 160);

  // Decorative line
  ctx.fillStyle = "#c9a86a";
  ctx.fillRect(500, 195, 200, 3);

  // Main title
  ctx.fillStyle = "#ffffff";
  ctx.font = "58px Georgia, serif";
  ctx.fillText("With Love", 600, 290);

  ctx.fillStyle = "#d9c18e";
  ctx.font = "italic 58px Georgia, serif";
  ctx.fillText("& Gratitude", 600, 365);

  // Linda's photograph
  drawPhoto(ctx, photo);

  // Christmas greeting
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 52px Georgia, serif";
  ctx.fillText("Merry Christmas!", 600, 1030);

  // New Year message
  ctx.fillStyle = "#f4f0e7";
  ctx.font = "32px Georgia, serif";

  ctx.fillText(
    "May 2027 bring you prosperity, happiness",
    600,
    1110
  );

  ctx.fillText(
    "and beautiful new opportunities.",
    600,
    1160
  );

  // Signature
  ctx.fillStyle = "#d9c18e";
  ctx.font = "italic 30px Georgia, serif";
  ctx.fillText("With love,", 600, 1310);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 48px Georgia, serif";
  ctx.fillText("Curtis", 600, 1380);

  // Footer
  ctx.fillStyle = "#c9a86a";
  ctx.font = "600 21px Arial, sans-serif";

  ctx.fillText(
    "CHRISTMAS 2026  ·  NEW YEAR 2027",
    600,
    1530
  );

  return canvas;
}


// PNG DOWNLOAD
if (pngButton && photo) {
  pngButton.addEventListener("click", async () => {
    pngButton.disabled = true;
    setStatus("Preparing your Christmas card...");

    try {
      await waitForPhoto();

      const canvas = createCardCanvas();

      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob((result) => {
          if (result) {
            resolve(result);
          } else {
            reject(new Error("Could not generate the PNG."));
          }
        }, "image/png");
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "Curtis-Christmas-Wish-2027.png";

      document.body.appendChild(link);
      link.click();
      link.remove();

      // Give the browser time to start the download.
      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 3000);

      setStatus("Your card is ready. Check your Downloads folder.");

    } catch (error) {
      console.error("PNG generation failed:", error);

      setStatus(
        "Unable to generate the card. Please check the photograph and try again."
      );

    } finally {
      pngButton.disabled = false;
    }
  });
}


// PDF DOWNLOAD
if (pdfButton) {
  pdfButton.addEventListener("click", () => {
    setStatus("Choose Save as PDF in the print window.");

    window.print();
  });
}
