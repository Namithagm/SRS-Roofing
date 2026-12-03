import { useState } from 'react';
import Modal from '../common/Modal';
import { employees } from '../../data/mockData';

const sources = ['Website', 'WhatsApp', 'Facebook', 'Instagram', 'Phone Calls', 'Walk-ins', 'Other Sources'];
const products = ['Colour Coated Roofing Sheets', 'Galvalume Sheets', 'PUF Insulated Panels', 'Polycarbonate Skylights', 'Purlins & C-Sections', 'Ridge Caps & Accessories'];
const empty = { name: '', phone: '', email: '', source: '', product: '', assignee: '', city: '', notes: '' };

const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Enter the customer or company name';
  if (!/^(\+91[\s-]?)?[6-9]\d{4}\s?\d{5}$/.test(f.phone.trim())) e.phone = 'Enter a valid 10-digit Indian mobile number';
  if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address';
  if (!f.source) e.source = 'Select a lead source';
  if (!f.product) e.product = 'Select a product of interest';
  return e;
};

function Field({ label, error, required, children }) {
  return (
    <div>
      <label className="label">{label}{required && <span className="text-taupe"> *</span>}</label>
      {children}
      {error && <p className="mt-1 text-[11px] font-medium text-[#8A5A44]">{error}</p>}
    </div>
  );
}

export default function AddLeadModal({ open, onClose, onSubmit }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const close = () => { setForm(empty); setErrors({}); onClose(); };
  const submit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit(form);
    close();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="Add New Lead"
      subtitle="Capture a new enquiry. Fields marked * are required."
      width="max-w-2xl"
      footer={<><button className="btn-secondary" onClick={close}>Cancel</button><button className="btn-primary" form="add-lead">Save Lead</button></>}
    >
      <form id="add-lead" onSubmit={submit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Customer / Company Name" error={errors.name} required>
          <input className="input" value={form.name} onChange={set('name')} placeholder="e.g. Sri Murugan Constructions" />
        </Field>
        <Field label="Phone Number" error={errors.phone} required>
          <input className="input" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" />
        </Field>
        <Field label="Email" error={errors.email}>
          <input className="input" value={form.email} onChange={set('email')} placeholder="name@company.com" />
        </Field>
        <Field label="City">
          <input className="input" value={form.city} onChange={set('city')} placeholder="e.g. Salem" />
        </Field>
        <Field label="Lead Source" error={errors.source} required>
          <select className="input" value={form.source} onChange={set('source')}>
            <option value="">Select source</option>{sources.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Product Interest" error={errors.product} required>
          <select className="input" value={form.product} onChange={set('product')}>
            <option value="">Select product</option>{products.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Assign To">
          <select className="input" value={form.assignee} onChange={set('assignee')}>
            <option value="">Unassigned</option>{employees.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Requirement Notes">
            <textarea rows={3} className="input resize-none" value={form.notes} onChange={set('notes')} placeholder="Roof area, sheet thickness, colour, delivery location…" />
          </Field>
        </div>
      </form>
    </Modal>
  );
}
