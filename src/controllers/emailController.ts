import nodemailer from "nodemailer";
import { Request, Response } from "express";
import PDFDocument from "pdfkit";
import { Readable } from "stream";

// Konfigurasi transporter untuk SMTP
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  throw new Error("EMAIL_USER and EMAIL_PASS must be defined in the environment variables.");
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Fungsi untuk membuat PDF struk
const generateInvoicePDF = (data: any): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const buffers: Buffer[] = [];

    doc.on("data", (chunk) => buffers.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(buffers)));
    doc.on("error", (err) => reject(err));

    // Mulai menulis ke PDF
    doc.fontSize(18).text("HOTEL INVOICE", { align: "center" }).moveDown();
    doc.fontSize(12).text(`Nama: ${data.name}`);
    doc.text(`Email: ${data.email}`);
    doc.text(`Room Type: ${data.roomType}`);
    doc.text(`Nomor Kamar: ${data.roomNumber}`);
    doc.text(`Check-in: ${data.checkIn}`);
    doc.text(`Check-out: ${data.checkOut}`);
    doc.text(`Total Harga: Rp ${data.price}`);
    doc.moveDown();
    doc.text("Terima kasih atas reservasi Anda!", { align: "center" });

    doc.end();
  });
};

// Endpoint untuk mengirim email dengan struk PDF
export const sendPaymentConfirmation = async (req: Request, res: Response): Promise<void> => {
  const { email, name, price, checkIn, checkOut, roomType, roomNumber } = req.body;

  if (!email) {
    res.status(400).json({ message: "Email is required" });
    return;
  }

  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("Missing EMAIL_USER or EMAIL_PASS in environment variables.");
      res.status(500).json({ message: "Email service not configured properly" });
      return;
    }
    // Pastikan PDF dibuat sebelum dikirim
    const pdfBuffer = await generateInvoicePDF({ email, name, price, checkIn, checkOut, roomType, roomNumber });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Konfirmasi Pembayaran Hotel",
      html: `
          <h3>Halo, ${name}!</h3>
          <p>Terima kasih telah melakukan pembayaran.</p>
          <p><strong>Detail Transaksi:</strong></p>
          <ul>
            <li><strong>Room Type:</strong> ${roomType}</li>
            <li><strong>Nomor Kamar:</strong> ${roomNumber}</li>
            <li><strong>Check-in:</strong> ${checkIn}</li>
            <li><strong>Check-out:</strong> ${checkOut}</li>
            <li><strong>Total Harga:</strong> Rp ${price}</li>
          </ul>
          <p>Struk pembayaran terlampir dalam email ini.</p>
          <p><strong>Hotel Management</strong></p>
        `,
      attachments: [
        {
          filename: "hotel_invoice.pdf",
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email with invoice sent successfully" });
  } catch (error) {
    console.error("Email Error:", error);
    res.status(500).json({ message: "Failed to send email" });
  }
};
