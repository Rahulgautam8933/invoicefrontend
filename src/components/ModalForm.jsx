import { Modal } from "antd";
import React, { useState } from "react";

const ModalForm = ({
  modalData,
  setModalData,
  modalStatus,
  setModalStatus,
  setUpdateStatus,
  onSubmit
}) => {
  const [formData, setFormData] = useState({
    name: "",
    customerName: "",
    date: "",
    products: [
      { productName: "", qty: 1, rate: 0, amount: 0 }
    ],
  });

  // Close modal
  const cancelModal = () => {
    setUpdateStatus((prev) => !prev);
    setModalData("");
    setModalStatus(false);
  };

  // Input change handler for main fields
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Product field change
  const handleProductChange = (index, field, value) => {
    const updatedProducts = [...formData.products];
    const product = updatedProducts[index];

    product[field] = value;

    // Auto calculate amount
    product.amount = product.qty * product.rate;

    setFormData({ ...formData, products: updatedProducts });
  };

  // Add new product
  const addProduct = () => {
    setFormData({
      ...formData,
      products: [
        ...formData.products,
        { productName: "", qty: 1, rate: 0, amount: 0 },
      ],
    });
  };

  // Remove product
  const removeProduct = (index) => {
    const updated = formData.products.filter((_, i) => i !== index);
    setFormData({ ...formData, products: updated });
  };

  // Submit handler
  const handleSubmit = () => {
    onSubmit(formData); // parent ko full data bhej raha hu
    cancelModal();
  };

  return (
    <>
      <Modal
        title="Create Invoice"
        centered
        open={modalStatus}
        onCancel={cancelModal}
        onOk={handleSubmit}
        width={600}   // yahan width badha sakte ho
  style={{ maxWidth: "90%" }}
        okText="Save Invoice"
      >
        {/* Name */}
        <label>Shop/Owner Name</label>
        <input
          type="text"
          name="name"
          className="w-full border rounded px-2 py-1 mb-2"
          value={formData.name}
          onChange={handleChange}
        />

        {/* Customer Name */}
        <label>Customer Name</label>
        <input
          type="text"
          name="customerName"
          className="w-full border rounded px-2 py-1 mb-2"
          value={formData.customerName}
          onChange={handleChange}
        />

        {/* Date */}
        <label>Date</label>
        <input
          type="date"
          name="date"
          className="w-full border rounded px-2 py-1 mb-3"
          value={formData.date}
          onChange={handleChange}
        />

        <h3 className="font-semibold mt-3 mb-2">Products</h3>

        {formData.products.map((item, index) => (
          <div
            key={index}
            className="border p-3 rounded mb-2 bg-gray-50"
          >
            <label>Product Name</label>
            <input
              type="text"
              className="w-full border rounded px-2 py-1 mb-2"
              value={item.productName}
              onChange={(e) =>
                handleProductChange(index, "productName", e.target.value)
              }
            />

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label>Qty</label>
                <input
                  type="number"
                  className="w-full border rounded px-2 py-1"
                  value={item.qty}
                  onChange={(e) =>
                    handleProductChange(index, "qty", Number(e.target.value))
                  }
                />
              </div>

              <div>
                <label>Rate</label>
                <input
                  type="number"
                  className="w-full border rounded px-2 py-1"
                  value={item.rate}
                  onChange={(e) =>
                    handleProductChange(index, "rate", Number(e.target.value))
                  }
                />
              </div>

              <div>
                <label>Amount</label>
                <input
                  type="number"
                  className="w-full border rounded px-2 py-1 bg-gray-200"
                  value={item.amount}
                  readOnly
                />
              </div>
            </div>

            {formData.products.length > 1 && (
              <button
                className="mt-2 text-red-600"
                onClick={() => removeProduct(index)}
              >
                Remove
              </button>
            )}
          </div>
        ))}

        <button
          className="mt-2 bg-blue-600 text-white px-3 py-1 rounded"
          onClick={addProduct}
        >
          + Add Product
        </button>
      </Modal>
    </>
  );
};

export default ModalForm;
