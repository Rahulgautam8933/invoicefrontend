import React, { useState, useRef, useEffect } from "react";
import { Printer } from "lucide-react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Invoice() {

  const printRef = useRef(null);
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);

  console.log("invoice", invoice);



  useEffect(() => {
    const API = import.meta.env.VITE_API_URL;
    window.scrollTo({ top: 0, behavior: "smooth" });
    const fetchInvoice = async () => {
      try {
        const res = await axios.get(`${API}/invoice/${id}`);
        setInvoice(res.data.data);
      } catch (error) {
        console.error("Error fetching invoice:", error);
      }
    };

    fetchInvoice();

  }, []);


  const data = [
    {}, {}, {}, {}
  ]
  const data1 = [
    {
      label: "",
      value: "Anil Ojha"
    },
    {
      label: "CUSTOMER SIGN",
      value: "AUTHORITY SIGN"
    },
    {
      label: "",
      value: ""
    },
  ]
  const bankData = [



    {
      label: "Bank Name:",
      value: "Indian Bank"
    },
    {
      label: "IFSC Code:",
      value: "IDIB000L559"
    },
    {
      label: "A/C No:",
      value: "7396365754"
    },
  ]


  // 🔥 Print only invoice
  const handlePrint = () => {
    const printContents = printRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* 🔥 ONLY THIS AREA WILL BE PRINTED */}
      <div className="max-w-4xl mx-auto bg-white" ref={printRef}>

        <div className="max-w-4xl mx-auto bg-white mt-24 shadow-lg">
          <div className="bg-white border-2 border-black">
            <div className="text-center py-1 border-b-2 border-black">
              <h3 className="text-xl font-bold">Gatimaan Computer & Graphics</h3>

            </div>

            <div className="text-center py-2 border-b-2 border-black text-sm">
              <p className="m-0 p-0">
                Laptop, Desktop, Printer Repairing, Computer Accessories & Online
                Work
              </p>
              <p className="font-semibold m-0 p-0">
                UGF - 67 Adarsh Vihar, Shankar Engineering College Chauraha
              </p>
            </div>

            <div className="grid grid-cols-2 border-b-2 border-black">
              <div className="p-1 border-r-2 border-black">
                <p className="text-sm m-0 p-0">
                  <span className="font-semibold">MOB:</span> +91-9507016343,
                  +91-9415201091
                </p>
              </div>
              <div className="p-1">
                <span className="font-semibold">DATE</span>
                <span className="ml-2 border-b border-gray-400 outline-none">{invoice?.date}</span>

              </div>
            </div>

            <div className="grid grid-cols-2 border-b-2 border-black">
              <div className="p-1 border-r-2 border-black flex items-center">
                <span className="font-semibold mr-2">M/S</span>
                <span className="flex-1 border-b border-gray-400 outline-none">{invoice?.customerName}</span>

              </div>
              <div className="p-1 text-center">
                <span className="font-semibold">{invoice?.billType}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 border-b-2 border-black">
              <div className="p-1 border-r-2 border-black"></div>
              <div className="p-1 flex items-center justify-center">
                <span className="font-semibold mr-2">BILL NO.</span>
                <span className="w-24 border-b border-gray-400 outline-none text-center">{invoice?.billNo}</span>

              </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-12 border-b-2 border-black font-semibold bg-gray-50">
              <div className="col-span-1 p-1 border-r-2 border-black text-center">
                SL. NO.
              </div>
              <div className="col-span-5 p-1 border-r-2 border-black text-center">
                PARTICULAR
              </div>
              <div className="col-span-2 p-1 border-r-2 border-black text-center">
                QTY
              </div>
              <div className="col-span-2 p-1 border-r-2 border-black text-center">
                RATE
              </div>
              <div className="col-span-2 p-1 text-center">AMOUNT</div>
            </div>

            {invoice?.products?.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-12 border-b-2 border-black"
              >
                <div className="col-span-1 p-1 border-r-2 border-black text-center text-sm">
                  {index + 1}
                </div>

                <div className="col-span-5 p-1 border-r-2 border-black">
                  <span className="w-full outline-none text-center">
                    {item?.productName}
                  </span>

                </div>

                <div className="col-span-2 p-1 border-r-2 border-black">
                  <span className="w-full outline-none text-center">
                    {item?.qty}
                  </span>

                </div>

                <div className="col-span-2 p-1 border-r-2 border-black">
                  <span className="w-full outline-none text-center">
                    {item?.rate}
                  </span>

                </div>

                <div className="col-span-2 p-1 text-center ">
                  ₹{item?.amount}
                </div>
              </div>
            ))}
            {data?.map((item, index) => {
              const isLast = index === data.length - 1;
              return (
                <div
                  key={index}
                  className={`grid grid-cols-12 ${isLast ? "border-b-2 border-black" : ""}`}
                >
                  <div style={{ height: "30px" }} className="col-span-1 p-1 border-r-2 border-black text-center text-sm">

                  </div>

                  <div className="col-span-5 p-1 border-r-2 border-black">
                    <span className="w-full outline-none text-sm">
                      {item?.productName}
                    </span>

                  </div>

                  <div className="col-span-2 p-1 border-r-2 border-black">
                    <span className="w-full outline-none text-center">
                      {item?.qty}
                    </span>

                  </div>

                  <div className="col-span-2 p-1 border-r-2 border-black">
                    <span className="w-full outline-none text-center">
                      {item?.rate}
                    </span>

                  </div>

                  <div className="col-span-2 p-1 text-center text-sm">
                    {item?.amount}
                  </div>
                </div>
              )
            }
            )
            }

            <div className="grid grid-cols-12 border-b-2 border-black bg-gray-50">
              <div className="col-span-10 p-1 border-r-2 border-black text-right font-semibold">
                TOTAL
              </div>
              <div className="col-span-2 p-1 text-center font-semibold">
                ₹{invoice?.finalTotal}
              </div>
            </div>

            <div className="grid grid-cols-12 border-b-2 border-black">
              <div className="col-span-10 p-1 border-r-2 border-black text-right font-semibold">
                All Total
              </div>
              <div className="col-span-2 p-1 text-center font-semibold">
                ₹{invoice?.finalTotal}
              </div>
            </div>




            <div
              className="grid grid-cols-12  border-black"
            >
              <div style={{ height: "30px" }} className="col-span-6 p-1  border-black text-center text-sm">
              </div>
              <div className="col-span-6 p-1 font-bold  border-black text-center text-sm">

              </div>
            </div>
            <div
              className="grid grid-cols-12  border-black"
            >
              <div style={{ height: "30px" }} className="col-span-6 p-1  border-black text-center text-sm">
              </div>
              <div className="col-span-6 p-1 font-bold  border-black text-center text-sm">

              </div>
            </div>



            {
              data1.map((item, index) => {
                const isLast = index === data.length - 1;

                return (
                  <>
                    <div
                      key={index}
                      className={`grid grid-cols-12 ${isLast ? "border-b-2 border-black" : ""}`}
                    >
                      <div style={{ height: "30px" }} className="col-span-6 p-1  border-black text-center text-sm">
                        {item?.label}
                      </div>
                      <div className="col-span-6 p-1 font-bold  border-black text-center text-sm">
                        {item?.value}
                      </div>
                    </div>
                  </>
                )
              })
            }

            <div
              className="grid grid-cols-12  border-t-2 border-black"
            >
              <div className="col-span-6 p-1 border-r-2 border-black text-start text-sm">
                {/* <p> </p> */}
                Declaration:-
                We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.
              </div>
              <div className="col-span-6 p-1   border-black text-start text-sm">
                <p>Bank Name: Indian Bank</p>
                <p>IFSC Code: IDIB000L559</p>
                <p>A/C No: 7396365754</p>
              </div>
            </div>


            {/* {
            bankData?.map((item, index) => {
              return (
                <div
                  key={index}
                  className="grid grid-cols-12  border-t-2 border-black"
                >
                  <div style={{ height: "30px" }} className="col-span-6 p-1 border-r-2 border-black text-center text-sm">
                    {item?.label}
                  </div>
                  <div style={{ height: "30px" }} className="col-span-6 p-1 font-bold  border-black text-center text-sm">
                    {item?.value}
                  </div>
                </div>

              )
            })
          } */}






          </div>
        </div>
        <div
          className="grid grid-cols-12  "
        >
          <div style={{ height: "30px" }} className="col-span-10 p-1   text-start  text-md">
            Note:- This bill is system-generated and does not require any signature or stamp.

          </div>
          <div className="col-span-2 p-1 font-bold   text-center text-sm">

          </div>
        </div>
      </div>

      {/* Print Button (hidden in print) */}
      <div className="mt-4 text-center print:hidden">
        <button
          onClick={handlePrint}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-1 mx-auto"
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
