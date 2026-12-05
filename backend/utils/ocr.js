/*
  OCR integration will be added in the AI service.
  This placeholder does not claim to verify a certificate.
*/
async function extractCertificateText(filePath) {
    return {
        text: "",
        message: "OCR service is not connected yet."
    };
}

module.exports = { extractCertificateText };
