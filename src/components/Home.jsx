import React, { useEffect, useState } from 'react';
import { Search, Plus, Eye, Edit2, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ModalForm from './ModalForm';
import { Table } from 'antd';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [invoices, setInvoices] = useState([]);
  const [modalData, setModalData] = useState("");
  const [updateStatus, setUpdateStatus] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);


  console.log("invoices", invoices);


  const API = import.meta.env.VITE_API_URL; // env URL

  const fetchInvoices = async (p = page, l = limit) => {
    try {
      const res = await axios.get(`${API}/invoice`, {
        params: { page: p, limit: l }
      });

      setInvoices(res?.data?.data?.invoices || []);
      setTotal(res?.data?.data?.total || 0);
      setPage(res?.data?.data?.page || p);
      setLimit(res?.data?.data?.limit || l);

    } catch (error) {
      console.error("Error fetching invoices:", error);
    }
  };



  useEffect(() => {
    fetchInvoices();
  }, [updateStatus]);



  const navigate = useNavigate();

  const viewInvoice = (data) => {
    console.log("data", data);
    navigate(`/invoice/${data._id}`);

  }


  const columns = [
    {
      title: "Sr No",
      dataIndex: "srNo",
      key: "srNo",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Bill No",
      dataIndex: "billNo",
      key: "billNo",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Customer",
      dataIndex: "customerName",
      key: "customerName",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Final Total",
      dataIndex: "finalTotal",
      key: "finalTotal",
    },
    {
      title: "Action",
      key: "action",
      render: (_, item) => {
        return (
          <div className="d-flex gap-2 m-2 flex column">
            <Eye />

            <Edit2
              onClick={() => {
                setModalData(item);
                setIsModalOpen(true);
              }}
              style={{ cursor: "pointer" }}
            />

            <Trash2 />
          </div>
        );
      },
    },
  ];


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Navbar */}
      {/* Summary Cards */}

      {/* Main Content with top padding for fixed navbar */}
      <div className="pt-24 px-6 pb-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-gray-600 text-sm font-medium mb-2">Total Invoices</h3>
              <p className="text-3xl font-bold text-gray-900">{invoices.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-gray-600 text-sm font-medium mb-2">Total Amount</h3>
              <p className="text-3xl font-bold text-gray-900">₹{invoices.reduce((sum, inv) => sum + inv.total, 0).toLocaleString()}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-gray-600 text-sm font-medium mb-2">Pending Payments</h3>
              <p className="text-3xl font-bold text-yellow-600">
                ₹{invoices.filter(inv => inv.status === 'Pending').reduce((sum, inv) => sum + inv.total, 0).toLocaleString()}
              </p>
            </div>
          </div>
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Invoice Management</h1>
            <p className="text-gray-600">Manage all your invoices in one place</p>
          </div>

          {/* Filters and Actions */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search Bar */}
              <div className="relative flex-1 w-full md:max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by customer name or bill number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Add Invoice Button */}
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors w-full md:w-auto justify-center"
              >
                <Plus size={20} />
                Add Invoice
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <Table
                dataSource={invoices}
                columns={columns}
                pagination={{
                  current: page,
                  pageSize: limit,
                  total: total,
                  onChange: (p, l) => {
                    setPage(p);
                    setLimit(l);
                    fetchInvoices(p, l); // fetch new page data
                  },
                  showSizeChanger: true,
                }}
              />
            </div>
          </div>


        </div>
      </div>

      {
        isModalOpen && (
          <ModalForm
            modalData={modalData}
            setModalData={setModalData}
            modalStatus={isModalOpen}
            setModalStatus={setIsModalOpen}
            setUpdateStatus={setUpdateStatus}
          />
        )
      }


    </div>
  );
}