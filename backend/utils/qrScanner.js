const sharp = require("sharp");
const jsQR = require("jsqr");

async function scanQRCode(filePath) {
  try {
    const { data, info } = await sharp(filePath)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const qrCode = jsQR(
      new Uint8ClampedArray(data),
      info.width,
      info.height
    );

    if (qrCode) {
      return {
        detected: true,
        qrData: qrCode.data,
        status: "QR_CODE_DETECTED"
      };
    }

    return {
      detected: false,
      qrData: "",
      status: "QR_CODE_NOT_FOUND"
    };
  } catch (error) {
    console.error("QR scanning error:", error.message);

    return {
      detected: false,
      qrData: "",
      status: "QR_SCAN_FAILED"
    };
  }
}

module.exports = scanQRCode;