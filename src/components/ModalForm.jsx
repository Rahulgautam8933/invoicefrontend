import { Modal } from "antd";
import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";

const ModalForm = ({
  modalData,
  setModalData,
  modalStatus,
  setModalStatus,
  setUpdateStatus,

}) => {
  const [formData, setFormData] = useState(modalData ? { ...modalData } : {

    customerName: "",
    customerPhone: "",
    customerEmail: "",
    paidStatus: "Unpaid",
    billType: "Bill",
    date: new Date().toISOString().split("T")[0],
    products: [{ productName: "", qty: "", rate: "", amount: "" }],
  });


  console.log("formData", modalData);


  const cancelModal = () => {
    setUpdateStatus((prev) => !prev);
    setModalData("");
    setModalStatus(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleProductChange = (index, field, value) => {
    const updatedProducts = [...formData.products];
    const product = updatedProducts[index];

    product[field] = value;
    product.amount = product.qty * product.rate;

    setFormData({ ...formData, products: updatedProducts });
  };

  const addProduct = () => {
    setFormData({
      ...formData,
      products: [
        ...formData.products,
        { productName: "", qty: "", rate: "", amount: "" },
      ],
    });
  };

  const removeProduct = (index) => {
    const updated = formData.products.filter((_, i) => i !== index);
    setFormData({ ...formData, products: updated });
  };

  const handleSubmit = async () => {
    const API = import.meta.env.VITE_API_URL;
    try {
      const response = await axios.post(`${API}/invoice/create`, formData);

      console.log("API Response:", response.data);
      toast.success(response?.data?.message)

      cancelModal();

    } catch (error) {
      console.error("API Error:", error);
    }
  };
  const updateSubmit = async () => {
    const API = import.meta.env.VITE_API_URL;
    try {
      const response = await axios.patch(`${API}/invoice/update/${modalData?._id}`, formData);
      toast.success(response?.data?.message)
      console.log("API Response:", response.data);

      cancelModal();

    } catch (error) {
      console.error("API Error:", error);
    }
  };

  return (
    <>
      <Modal
        title="Create Invoice"
        centered
        open={modalStatus}
        onCancel={cancelModal}
        onOk={modalData ? updateSubmit : handleSubmit}
        width={800}
        okText="Save Invoice"
      >
        {/* Shop/Owner Name */}

        {/* Customer Name */}
        <div className="row">
          <div className="col-12 col-md-6">

            <div className="mb-3">
              <label className="form-label">Customer Name</label>
              <input
                type="text"
                name="customerName"
                className="form-control"
                value={formData.customerName}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="col-12 col-md-6">

            <div className="mb-3">
              <label className="form-label"> Phone Number</label>
              <input
                type="text"
                name="customerPhone"
                className="form-control"
                value={formData.customerPhone}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="col-12 col-md-6">

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="text"
                name="customerEmail"
                className="form-control"
                value={formData.customerEmail}
                onChange={handleChange}
              />
            </div>

          </div>
          <div className="col-12 col-md-6">
            {/* Date */}
            <div className="mb-3">
              <label className="form-label">Date</label>
              <input
                type="date"
                name="date"
                className="form-control"
                value={formData.date}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="col-12 col-md-6">
            {/* Date */}
            <div className="mb-3">
              <label className="form-label">Paid Status</label>
              <select name="paidStatus"
                className="form-control"
                value={formData.paidStatus}
                onChange={handleChange}>
                <option value="">Please Select</option>
                <option value="Unpaid">Unpaid</option>
                <option value="Paid">Paid</option>
              </select>

            </div>
          </div>
          <div className="col-12 col-md-6">
            {/* Date */}
            <div className="mb-3">
              <label className="form-label">Bill Type</label>
              <select name="billType"
                className="form-control"
                value={formData.billType}
                onChange={handleChange}>
                <option value="">Please Select</option>
                <option value="Bill">Bill</option>
                <option value="Quotation">Quotation</option>
              </select>

            </div>
          </div>

        </div>



        <h5 className="fw-bold mt-4 mb-2">Products</h5>

        {formData.products.map((item, index) => (
          <div
            key={index}
            className="border rounded p-3 mb-3 bg-light"
          >
            {/* Product Name */}
            <div className="mb-3">
              <label className="form-label">Product Name</label>
              <input
                type="text"
                className="form-control"
                value={item.productName}
                onChange={(e) =>
                  handleProductChange(index, "productName", e.target.value)
                }
              />
            </div>

            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label">Qty</label>
                <input
                  type="number"
                  className="form-control"
                  value={item.qty}
                  onChange={(e) =>
                    handleProductChange(index, "qty", e.target.value)
                  }
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Rate</label>
                <input
                  type="number"
                  className="form-control"
                  value={item.rate}
                  onChange={(e) =>
                    handleProductChange(index, "rate", e.target.value)
                  }
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Amount</label>
                <input
                  type="number"
                  className="form-control bg-secondary-subtle"
                  value={item.amount}
                  readOnly
                />
              </div>
            </div>

            {/* Remove Button */}
            {formData.products.length > 1 && (
              <button
                className="btn btn-danger btn-sm mt-2"
                onClick={() => removeProduct(index)}
              >
                Remove
              </button>
            )}
          </div>
        ))}

        {/* Add Product */}
        <button className="btn btn-primary mt-2" onClick={addProduct}>
          + Add Product
        </button>
      </Modal>
    </>
  );
};

export default ModalForm;
