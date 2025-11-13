//https://claude.ai/public/artifacts/add1f8ee-8f4b-4ee5-b7dc-02e548ea9681

import React, { useState } from 'react';
import { FileDown, Printer, Plus, Trash2 } from 'lucide-react';

const InvoiceGenerator = () => {
  const [invoiceData, setInvoiceData] = useState({
    invoiceNo: '',
    date: '',
    deliveryNote: '',
    modeOfPayment: '',
    despatchDocNo: '',
    deliveryNoteDate: '',
    despatchThrough: '',
    destination: '',
    deliveryTo: '',
    buyerOrderNo: '',
    customerName: '',
    address: '',
    gstuin: '',
    stateCode: '',
    email: '',
    items: [{ slNo: 1, description: '', hsnSac: '', quantity: '', rate: '', per: 'pieces', amount: '' }],
    cgstRate: '9.00%',
    cgstAmount: '',
    sgstRate: '9.00%',
    sgstAmount: '',
    totalTaxAmount: '',
    bankName: '',
    accountNo: '',
    ifscCode: ''
  });

  const addItem = () => {
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, {
        slNo: invoiceData.items.length + 1,
        description: '',
        hsnSac: '',
        quantity: '',
        rate: '',
        per: 'pieces',
        amount: ''
      }]
    });
  };

  const removeItem = (index) => {
    const newItems = invoiceData.items.filter((_, i) => i !== index);
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...invoiceData.items];
    newItems[index][field] = value;

    if (field === 'quantity' || field === 'rate') {
      const qty = parseFloat(newItems[index].quantity) || 0;
      const rate = parseFloat(newItems[index].rate) || 0;
      newItems[index].amount = (qty * rate).toFixed(2);
    }

    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const calculateTotals = () => {
    const total = invoiceData.items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
    const cgst = parseFloat(invoiceData.cgstAmount) || 0;
    const sgst = parseFloat(invoiceData.sgstAmount) || 0;
    return { subtotal: total, cgst, sgst, total: total + cgst + sgst };
  };

  const totals = calculateTotals();

  const numberToWords = (num) => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

    if (num === 0) return 'Zero';
    if (num < 10) return ones[num];
    if (num < 20) return teens[num - 10];
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? ' ' + ones[num % 10] : '');
    if (num < 1000) return ones[Math.floor(num / 100)] + ' Hundred' + (num % 100 ? ' ' + numberToWords(num % 100) : '');
    if (num < 100000) return numberToWords(Math.floor(num / 1000)) + ' Thousand' + (num % 1000 ? ' ' + numberToWords(num % 1000) : '');
    return 'Number too large';
  };

  const generatePDF = () => {
    const printContent = document.getElementById('invoice-preview').innerHTML;
    const printWindow = window.open('', '', 'height=800,width=1000');
    printWindow.document.write(`
      <html>
        <head>
          <title>Tax Invoice</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            table { width: 100%; border-collapse: collapse; margin: 10px 0; }
            td, th { border: 1px solid #000; padding: 8px; text-align: left; font-size: 12px; }
            .header { font-weight: bold; background-color: #f0f0f0; }
            .text-right { text-align: right; }
            .text-center { text-align: center; }
            h2 { text-align: center; margin: 10px 0; }
            .company-header { background-color: #333; color: white; padding: 10px; }
          </style>
        </head>
        <body>${printContent}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Tax Invoice Generator</h1>

          {/* Company & Invoice Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-700">Invoice Details</h3>
              <input
                type="text"
                placeholder="Invoice Number"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.invoiceNo}
                onChange={(e) => setInvoiceData({...invoiceData, invoiceNo: e.target.value})}
              />
              <input
                type="date"
                placeholder="Date"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.date}
                onChange={(e) => setInvoiceData({...invoiceData, date: e.target.value})}
              />
              <input
                type="text"
                placeholder="Delivery Note"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.deliveryNote}
                onChange={(e) => setInvoiceData({...invoiceData, deliveryNote: e.target.value})}
              />
              <input
                type="text"
                placeholder="Mode of Payment"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.modeOfPayment}
                onChange={(e) => setInvoiceData({...invoiceData, modeOfPayment: e.target.value})}
              />
              <input
                type="text"
                placeholder="Despatch Document No"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.despatchDocNo}
                onChange={(e) => setInvoiceData({...invoiceData, despatchDocNo: e.target.value})}
              />
              <input
                type="date"
                placeholder="Delivery Note Date"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.deliveryNoteDate}
                onChange={(e) => setInvoiceData({...invoiceData, deliveryNoteDate: e.target.value})}
              />
              <input
                type="text"
                placeholder="Despatch Through"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.despatchThrough}
                onChange={(e) => setInvoiceData({...invoiceData, despatchThrough: e.target.value})}
              />
              <input
                type="text"
                placeholder="Destination"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.destination}
                onChange={(e) => setInvoiceData({...invoiceData, destination: e.target.value})}
              />
              <input
                type="text"
                placeholder="Delivery To"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.deliveryTo}
                onChange={(e) => setInvoiceData({...invoiceData, deliveryTo: e.target.value})}
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-700">Customer Details</h3>
              <input
                type="text"
                placeholder="Buyer's Order No."
                className="w-full border rounded px-3 py-2"
                value={invoiceData.buyerOrderNo}
                onChange={(e) => setInvoiceData({...invoiceData, buyerOrderNo: e.target.value})}
              />
              <input
                type="text"
                placeholder="Customer Name"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.customerName}
                onChange={(e) => setInvoiceData({...invoiceData, customerName: e.target.value})}
              />
              <textarea
                placeholder="Address"
                rows="3"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.address}
                onChange={(e) => setInvoiceData({...invoiceData, address: e.target.value})}
              />
              <input
                type="text"
                placeholder="GST/UIN"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.gstuin}
                onChange={(e) => setInvoiceData({...invoiceData, gstuin: e.target.value})}
              />
              <input
                type="text"
                placeholder="State Name, Tamil Nadu Code 33"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.stateCode}
                onChange={(e) => setInvoiceData({...invoiceData, stateCode: e.target.value})}
              />
              <input
                type="email"
                placeholder="E-Mail"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.email}
                onChange={(e) => setInvoiceData({...invoiceData, email: e.target.value})}
              />
            </div>
          </div>

          {/* Items */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Items</h3>
              <button
                onClick={addItem}
                className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
              >
                <Plus size={16} /> Add Item
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border p-2 text-sm">Sl No</th>
                    <th className="border p-2 text-sm">Description</th>
                    <th className="border p-2 text-sm">HSN/SAC</th>
                    <th className="border p-2 text-sm">Quantity</th>
                    <th className="border p-2 text-sm">Rate</th>
                    <th className="border p-2 text-sm">Per</th>
                    <th className="border p-2 text-sm">Amount</th>
                    <th className="border p-2 text-sm">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceData.items.map((item, index) => (
                    <tr key={index}>
                      <td className="border p-2">{index + 1}</td>
                      <td className="border p-2">
                        <input
                          type="text"
                          className="w-full border-0 focus:ring-0"
                          value={item.description}
                          onChange={(e) => updateItem(index, 'description', e.target.value)}
                        />
                      </td>
                      <td className="border p-2">
                        <input
                          type="text"
                          className="w-full border-0 focus:ring-0"
                          value={item.hsnSac}
                          onChange={(e) => updateItem(index, 'hsnSac', e.target.value)}
                        />
                      </td>
                      <td className="border p-2">
                        <input
                          type="number"
                          className="w-full border-0 focus:ring-0"
                          value={item.quantity}
                          onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                        />
                      </td>
                      <td className="border p-2">
                        <input
                          type="number"
                          className="w-full border-0 focus:ring-0"
                          value={item.rate}
                          onChange={(e) => updateItem(index, 'rate', e.target.value)}
                        />
                      </td>
                      <td className="border p-2">
                        <input
                          type="text"
                          className="w-full border-0 focus:ring-0"
                          value={item.per}
                          onChange={(e) => updateItem(index, 'per', e.target.value)}
                        />
                      </td>
                      <td className="border p-2 text-right">{item.amount}</td>
                      <td className="border p-2 text-center">
                        <button
                          onClick={() => removeItem(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tax Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-2">CGST Amount</label>
              <input
                type="number"
                step="0.01"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.cgstAmount}
                onChange={(e) => setInvoiceData({...invoiceData, cgstAmount: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">SGST Amount</label>
              <input
                type="number"
                step="0.01"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.sgstAmount}
                onChange={(e) => setInvoiceData({...invoiceData, sgstAmount: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Total Tax Amount</label>
              <input
                type="number"
                step="0.01"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.totalTaxAmount}
                onChange={(e) => setInvoiceData({...invoiceData, totalTaxAmount: e.target.value})}
              />
            </div>
          </div>

          {/* Bank Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-2">Bank Name</label>
              <input
                type="text"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.bankName}
                onChange={(e) => setInvoiceData({...invoiceData, bankName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">A/c No</label>
              <input
                type="text"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.accountNo}
                onChange={(e) => setInvoiceData({...invoiceData, accountNo: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">IFSC Code</label>
              <input
                type="text"
                className="w-full border rounded px-3 py-2"
                value={invoiceData.ifscCode}
                onChange={(e) => setInvoiceData({...invoiceData, ifscCode: e.target.value})}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={generatePDF}
              className="bg-green-600 text-white px-6 py-3 rounded flex items-center gap-2 hover:bg-green-700"
            >
              <FileDown size={20} /> Generate PDF
            </button>
          </div>
        </div>

        {/* Invoice Preview */}
        <div className="bg-white rounded-lg shadow-lg p-8" id="invoice-preview">
          <div className="border-2 border-black">
            {/* Header */}
            <div className="bg-gray-800 text-white p-3">
              <h2 className="text-xl font-bold">SRI BALAJI GRANITES</h2>
              <p className="text-sm"> 83/17-A2 , ERANKADU</p>
              <p className="text-sm">BODINAICKENPATTY</p>
              <p className="text-sm">SALEM - 636005</p>
              <p className="text-sm">GST/UIN : 33BODPM7065P1ZF</p>
              <p className="text-sm">State Name : Tamil Nadu,Code 33</p>
              <p className="text-sm">E-Mail : sbgslm20@gmail.com</p>
            </div>

            <div className="text-center border-b-2 border-black py-2">
              <h3 className="text-lg font-bold">Tax Invoice</h3>
              <span className="text-sm">(Original)</span>
            </div>

            {/* Invoice Details Grid */}
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="border border-black p-2 font-semibold w-1/4">INVOICE NO:</td>
                  <td className="border border-black p-2">{invoiceData.invoiceNo}</td>
                  <td className="border border-black p-2 font-semibold">Dated:</td>
                  <td className="border border-black p-2">{invoiceData.date}</td>
                </tr>
                <tr>
                  <td className="border border-black p-2 font-semibold">Delivery Note</td>
                  <td className="border border-black p-2">{invoiceData.deliveryNote}</td>
                  <td className="border border-black p-2 font-semibold">Mode/Terms of Payment</td>
                  <td className="border border-black p-2">{invoiceData.modeOfPayment}</td>
                </tr>
                <tr>
                  <td className="border border-black p-2 font-semibold">Despatch Document No</td>
                  <td className="border border-black p-2">{invoiceData.despatchDocNo}</td>
                  <td className="border border-black p-2 font-semibold">Delivery Note Date</td>
                  <td className="border border-black p-2">{invoiceData.deliveryNoteDate}</td>
                </tr>
                <tr>
                  <td className="border border-black p-2 font-semibold">Despatch through</td>
                  <td className="border border-black p-2">{invoiceData.despatchThrough}</td>
                  <td className="border border-black p-2 font-semibold">Destination</td>
                  <td className="border border-black p-2">{invoiceData.destination}</td>
                </tr>
                <tr>
                  <td className="border border-black p-2 font-semibold">Delivery To</td>
                  <td className="border border-black p-2" colSpan="3">{invoiceData.deliveryTo}</td>
                </tr>
              </tbody>
            </table>

            {/* Customer Details */}
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="border border-black p-2 font-semibold w-1/4">Buyer's Order No.</td>
                  <td className="border border-black p-2" colSpan="3">{invoiceData.buyerOrderNo}</td>
                </tr>
                <tr>
                  <td className="border border-black p-2 font-semibold" rowSpan="4">INVOICE TO:<br/>{invoiceData.customerName}</td>
                  <td className="border border-black p-2" rowSpan="4">{invoiceData.address}</td>
                </tr>
              </tbody>
            </table>

            {/* Items Table */}
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border border-black p-2">Sl No</th>
                  <th className="border border-black p-2">Description of Goods</th>
                  <th className="border border-black p-2">HSN/SAC</th>
                  <th className="border border-black p-2">Quantity</th>
                  <th className="border border-black p-2">Rate</th>
                  <th className="border border-black p-2">Per</th>
                  <th className="border border-black p-2">Amount in Rupees</th>
                </tr>
              </thead>
              <tbody>
                {invoiceData.items.map((item, index) => (
                  <tr key={index}>
                    <td className="border border-black p-2 text-center">{index + 1}</td>
                    <td className="border border-black p-2">{item.description}</td>
                    <td className="border border-black p-2 text-center">{item.hsnSac}</td>
                    <td className="border border-black p-2 text-center">{item.quantity}</td>
                    <td className="border border-black p-2 text-right">{item.rate}</td>
                    <td className="border border-black p-2 text-center">{item.per}</td>
                    <td className="border border-black p-2 text-right">{item.amount}</td>
                  </tr>
                ))}
                <tr>
                  <td className="border border-black p-2" colSpan="3" rowSpan="4">
                    <p className="font-semibold">*CGST@9%</p>
                    <p className="font-semibold">*SGST@9%</p>
                  </td>
                  <td className="border border-black p-2 text-center font-semibold" colSpan="2">Total</td>
                  <td className="border border-black p-2 text-center">{totals.subtotal.toFixed(2)}</td>
                  <td className="border border-black p-2 text-right">{totals.subtotal.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>

            {/* Tax Details */}
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="border border-black p-2 font-semibold w-1/4">Amount Chargeable (in Words)</td>
                  <td className="border border-black p-2" colSpan="5">E &amp; O E</td>
                </tr>
                <tr className="bg-gray-200">
                  <td className="border border-black p-2 text-center" rowSpan="2">HSN/SAC</td>
                  <td className="border border-black p-2 text-center" rowSpan="2">Taxable Value</td>
                  <td className="border border-black p-2 text-center" colSpan="2">Central Tax</td>
                  <td className="border border-black p-2 text-center" colSpan="2">State Tax</td>
                  <td className="border border-black p-2 text-center" rowSpan="2">Total Tax Amount</td>
                </tr>
                <tr className="bg-gray-200">
                  <td className="border border-black p-2 text-center">Rate</td>
                  <td className="border border-black p-2 text-center">Amount</td>
                  <td className="border border-black p-2 text-center">Rate</td>
                  <td className="border border-black p-2 text-center">Amount</td>
                </tr>
                <tr>
                  <td className="border border-black p-2 text-center">6802</td>
                  <td className="border border-black p-2 text-center">{totals.subtotal.toFixed(2)}</td>
                  <td className="border border-black p-2 text-center">{invoiceData.cgstRate}</td>
                  <td className="border border-black p-2 text-center">{invoiceData.cgstAmount}</td>
                  <td className="border border-black p-2 text-center">{invoiceData.sgstRate}</td>
                  <td className="border border-black p-2 text-center">{invoiceData.sgstAmount}</td>
                  <td className="border border-black p-2 text-center">{totals.total.toFixed(2)}</td>
                </tr>
                <tr>
                  <td className="border border-black p-2 font-semibold">Tax Amount (in Words): INR {numberToWords(Math.round(totals.total))} only</td>
                  <td className="border border-black p-2 text-center" colSpan="6"></td>
                </tr>
              </tbody>
            </table>

            {/* Bank Details */}
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="border border-black p-2 w-1/2">
                    <p className="font-semibold">Company's Bank Details</p>
                    <p>Bank Name: {invoiceData.bankName}</p>
                    <p>A/c No: {invoiceData.accountNo}</p>
                    <p>Branch & IFSC Code: {invoiceData.ifscCode}</p>
                  </td>
                  <td className="border border-black p-2 text-right align-bottom">
                    <p className="font-semibold">For SRI BALAJI GRANITES</p>
                    <br/><br/>
                    <p className="font-semibold">Authorized Signatory</p>
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Declaration */}
            <div className="border-t-2 border-black p-2 text-xs">
              <p className="font-semibold">Declaration: For SRI BALAJI GRANITES</p>
              <p>We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct</p>
              <p className="text-center font-semibold mt-2">This is a Computer Generated Invoice</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceGenerator;