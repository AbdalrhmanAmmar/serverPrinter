// Import the printer service (note: correct relative path and .js extension are required in ESM)
import printerService from "../../service/printer.js";

export const printLabel = async (req, res) => {
  try {
    const { type, ip, printerName, barcode } = req.body;

    const zpl = `
^XA
^FO30,30
^BY2
^BCN,80,Y,N,N
^FD${barcode}^FS
^XZ
`;

    if (type === "network") {
      await printerService.printNetwork(ip, zpl);
    }

    if (type === "usb") {
      await printerService.printUSB(printerName, zpl);
    }

    res.json({ message: "Label Printed Successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
