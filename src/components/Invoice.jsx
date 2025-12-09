import React, { useState, useRef } from "react";
import { Printer } from "lucide-react";

export default function Invoice() {
  const printRef = useRef(null);

  const [invoiceData, setInvoiceData] = useState({
    billNo: "",
    date: new Date().toISOString().split("T")[0],
    customerName: "M/S",
    items: Array(12)
      .fill(null)
      .map(() => ({ particular: "", qty: "", rate: "", amount: "" })),
    customerSign: "",
    authoritySign: "Anil Ojha",
  });

  const handleItemChange = (index, field, value) => {
    const newItems = [...invoiceData.items];
    newItems[index] = { ...newItems[index], [field]: value };

    if (field === "qty" || field === "rate") {
      const qty = parseFloat(newItems[index].qty) || 0;
      const rate = parseFloat(newItems[index].rate) || 0;
      newItems[index].amount = (qty * rate).toFixed(2);
    }

    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const calculateTotal = () => {
    return invoiceData.items
      .reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0)
      .toFixed(2);
  };

  // 🔥 Print only invoice
  const handlePrint = () => {
    const printContents = printRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload(); // avoid UI break
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* 🔥 ONLY THIS AREA WILL BE PRINTED */}
      <div ref={printRef} className="max-w-4xl mx-auto bg-white mt-24 shadow-lg">
        <div className="bg-white border-2 border-black">
          <div className="text-center py-4 border-b-2 border-black">
            <h1 className="text-3xl font-bold">Gatimaan Computer &</h1>
            <h1 className="text-3xl font-bold">Graphics</h1>
          </div>

          <div className="text-center py-2 border-b-2 border-black text-sm">
            <p>
              Laptop, Desktop, Printer Repairing, Computer Accessories & Online
              Work
            </p>
            <p className="font-semibold">
              UGF - 67 Adarsh Vihar, Shankar Engineering College Chauraha
            </p>
          </div>

          <div className="grid grid-cols-2 border-b-2 border-black">
            <div className="p-2 border-r-2 border-black">
              <p className="text-sm">
                <span className="font-semibold">MOB:</span> +91-9507016343,
                +91-9415201091
              </p>
            </div>
            <div className="p-2">
              <span className="font-semibold">DATE</span>
              <input
                type="date"
                value={invoiceData.date}
                onChange={(e) =>
                  setInvoiceData({ ...invoiceData, date: e.target.value })
                }
                className="ml-2 border-b border-gray-400 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 border-b-2 border-black">
            <div className="p-2 border-r-2 border-black flex items-center">
              <span className="font-semibold mr-2">M/S</span>
              <input
                type="text"
                value={invoiceData.customerName}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    customerName: e.target.value,
                  })
                }
                className="flex-1 border-b border-gray-400 outline-none"
              />
            </div>
            <div className="p-2 text-center">
              <span className="font-semibold">BILL</span>
            </div>
          </div>

          <div className="grid grid-cols-2 border-b-2 border-black">
            <div className="p-2 border-r-2 border-black"></div>
            <div className="p-2 flex items-center justify-center">
              <span className="font-semibold mr-2">BILL NO.</span>
              <input
                type="text"
                value={invoiceData.billNo}
                onChange={(e) =>
                  setInvoiceData({ ...invoiceData, billNo: e.target.value })
                }
                className="w-24 border-b border-gray-400 outline-none text-center"
              />
            </div>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-12 border-b-2 border-black font-semibold bg-gray-50">
            <div className="col-span-1 p-2 border-r-2 border-black text-center">
              SL. NO.
            </div>
            <div className="col-span-5 p-2 border-r-2 border-black text-center">
              PARTICULAR
            </div>
            <div className="col-span-2 p-2 border-r-2 border-black text-center">
              QTY
            </div>
            <div className="col-span-2 p-2 border-r-2 border-black text-center">
              RATE
            </div>
            <div className="col-span-2 p-2 text-center">AMOUNT</div>
          </div>

          {invoiceData.items.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-12 border-b-2 border-black"
            >
              <div className="col-span-1 p-1 border-r-2 border-black text-center text-sm">
                {index + 1}
              </div>

              <div className="col-span-5 p-1 border-r-2 border-black">
                <input
                  type="text"
                  value={item.particular}
                  onChange={(e) =>
                    handleItemChange(index, "particular", e.target.value)
                  }
                  className="w-full outline-none text-sm"
                />
              </div>

              <div className="col-span-2 p-1 border-r-2 border-black">
                <input
                  type="number"
                  value={item.qty}
                  onChange={(e) =>
                    handleItemChange(index, "qty", e.target.value)
                  }
                  className="w-full outline-none text-center"
                />
              </div>

              <div className="col-span-2 p-1 border-r-2 border-black">
                <input
                  type="number"
                  value={item.rate}
                  onChange={(e) =>
                    handleItemChange(index, "rate", e.target.value)
                  }
                  className="w-full outline-none text-center"
                />
              </div>

              <div className="col-span-2 p-1 text-center text-sm">
                {item.amount}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-12 border-b-2 border-black bg-gray-50">
            <div className="col-span-10 p-2 border-r-2 border-black text-right font-semibold">
              TOTAL
            </div>
            <div className="col-span-2 p-2 text-center font-semibold">
              {calculateTotal()}
            </div>
          </div>

          <div className="grid grid-cols-12 border-b-2 border-black">
            <div className="col-span-10 p-2 border-r-2 border-black text-right font-semibold">
              All Total
            </div>
            <div className="col-span-2 p-2 text-center font-semibold">
              {calculateTotal()}
            </div>
          </div>
        </div>
      </div>

      {/* Print Button (hidden in print) */}
      <div className="mt-4 text-center print:hidden">
        <button
          onClick={handlePrint}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 mx-auto"
        >
          <Printer size={20} />
          Print Invoice
        </button>
      </div>

      {/* Print Styles */}
      <style>
        {`
          @media print {
            body * {
              visibility: hidden;
            }
            .print-area, .print-area * {
              visibility: visible;
            }
          }
        `}
      </style>
    </div>
  );
}
