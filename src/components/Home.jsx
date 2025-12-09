import React, { useEffect, useState } from 'react';
import { Search, Plus, Eye, Edit2, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ModalForm from './ModalForm';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [invoices, setInvoices] = useState([
    {
      id: 1,
      billNo: 'INV-001',
      customerName: 'Raj Electronics',
      date: '2024-11-20',
      total: 15000,
      items: 5,
      status: 'Paid'
    },
    {
      id: 2,
      billNo: 'INV-002',
      customerName: 'Singh Computers',
      date: '2024-11-21',
      total: 8500,
      items: 3,
      status: 'Pending'
    },
    {
      id: 3,
      billNo: 'INV-003',
      customerName: 'Kumar IT Solutions',
      date: '2024-11-22',
      total: 25000,
      items: 8,
      status: 'Paid'
    },
    {
      id: 4,
      billNo: 'INV-004',
      customerName: 'Tech World',
      date: '2024-11-23',
      total: 12000,
      items: 4,
      status: 'Pending'
    }
  ]);

  const API = import.meta.env.VITE_API_URL; // env URL

  const fetchInvoices = async () => {
    try {
      const res = await axios.get(`${API}/invoice`);
      console.log("Invoices:", res.data);

      setInvoices(res.data.data.invoices || []); 
      // Assuming response = { success, message, data: [...] }

    } catch (error) {
      console.error("Error fetching invoices:", error);
    }
  };


  useEffect(() => {
    fetchInvoices();
  }, []);




  const [formData, setFormData] = useState({
    customerName: '',
    date: new Date().toISOString().split('T')[0],
    items: '',
    total: ''
  });

  const navigate = useNavigate();

  const viewInvoice= (data)=>{
    console.log("data",data);
    navigate(`/invoice/${data._id}`);
    
  }

  const filteredInvoices = invoices.filter(invoice => 
    invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.billNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const newInvoice = {
      id: invoices.length + 1,
      billNo: `INV-${String(invoices.length + 1).padStart(3, '0')}`,
      customerName: formData.customerName,
      date: formData.date,
      items: parseInt(formData.items),
      total: parseFloat(formData.total),
      status: 'Pending'
    };
    setInvoices([...invoices, newInvoice]);
    setIsModalOpen(false);
    setFormData({
      customerName: '',
      date: new Date().toISOString().split('T')[0],
      items: '',
      total: ''
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      setInvoices(invoices.filter(inv => inv.id !== id));
    }
  };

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
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Bill No.
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Customer Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Items
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredInvoices.length > 0 ? (
                  filteredInvoices.map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">{invoice.billNo}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-700">{invoice.customerName}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-600">{invoice.date}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-600">{invoice.items}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-semibold text-gray-900">₹{invoice.total.toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          invoice.status === 'Paid' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {invoice.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button onClick={()=>viewInvoice(invoice)} className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors" title="View">
                            <Eye size={18} />
                          </button>
                          <button className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors" title="Edit">
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(invoice.id)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors" 
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                      No invoices found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

         
        </div>
      </div>

      {
        isModalOpen &&(
          <ModalForm modalStatus={isModalOpen} setModalStatus={ setIsModalOpen }  />
        )
      }

     
    </div>
  );
}