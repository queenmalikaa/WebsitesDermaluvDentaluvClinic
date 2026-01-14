import React, { useState, useEffect, useCallback } from 'react';

// --- TYPE DEFINITIONS ---
interface ApiHomeTreatment {
  id: number;
  name: string;
  image: string;
  description: string;
  section_title: string;
  section_desc: string;
}
interface ApiAllTreatment {
  id: number;
  treatment_name: string;
  description: string;
}

// --- API CONFIG ---
const API_BASE_URL = 'https://api-ddc.bizpro.my.id'; // Tanpa PROXY_URL untuk tes langsung
// const PROXY_URL = 'https://cors.eu.org/'; // Komentari untuk sementara

// --- HELPER FUNCTION ---
const createFullImageUrl = (path: string): string => {
  if (!path) return '';
  try {
    return new URL(path, API_BASE_URL).href;
  } catch (e) {
    return path;
  }
};

// --- ICONS ---
const AddIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>;
const ViewIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>;
const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const CloseIcon = () => <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;

const HomeTreatmentsPage: React.FC = () => {
  const [homeTreatments, setHomeTreatments] = useState<ApiHomeTreatment[]>([]);
  const [allTreatments, setAllTreatments] = useState<ApiAllTreatment[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalType, setModalType] = useState<null | "add" | "edit" | "view">(null);
  const [activeTreatment, setActiveTreatment] = useState<ApiHomeTreatment | null>(null);
  const [form, setForm] = useState({
    id: 0,
    name: "",
    image: "",
    description: "",
    section_title: "",
    section_desc: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [homeRes, allRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/home_treatments/`),
        fetch(`${API_BASE_URL}/api/treatment/`),
      ]);
      if (!homeRes.ok || !allRes.ok) throw new Error("Failed to fetch treatment data.");

      const homeResult = await homeRes.json();
      const allResult = await allRes.json();

      setHomeTreatments(homeResult.success && Array.isArray(homeResult.data) ? homeResult.data : []);
      setAllTreatments(Array.isArray(allResult.data) ? allResult.data : Array.isArray(allResult) ? allResult : []);
    } catch (error) {
      showNotification(error instanceof Error ? error.message : "An unknown error occurred.", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const showNotification = (message: string, type: "success" | "error") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const openAdd = () => {
    const defaultSectionTitle = homeTreatments[0]?.section_title || "Perawatan Pilihan Terbaik";
    const defaultSectionDesc = homeTreatments[0]?.section_desc || "Temukan berbagai perawatan profesional.";
    setForm({
      id: 0,
      name: "",
      image: "",
      description: "",
      section_title: defaultSectionTitle,
      section_desc: defaultSectionDesc,
    });
    setModalType("add");
    setActiveTreatment(null);
  };

  const openEdit = (treatment: ApiHomeTreatment) => {
    setForm({
      id: treatment.id,
      name: treatment.name,
      image: treatment.image || "",
      description: treatment.description || "",
      section_title: treatment.section_title || "",
      section_desc: treatment.section_desc || "",
    });
    setActiveTreatment(treatment);
    setModalType("edit");
  };

  const openView = (treatment: ApiHomeTreatment) => {
    setActiveTreatment(treatment);
    setModalType("view");
  };

  const closeModal = () => {
    setModalType(null);
    setActiveTreatment(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submitCreate = async () => {
    if (!form.name.trim()) {
      showNotification("Name is required.", "error");
      return;
    }
    setIsSubmitting(true);
    try {
      console.log("Sending Create:", form);
      const res = await fetch(`${API_BASE_URL}/api/home_treatments/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          section_title: form.section_title,
          section_desc: form.section_desc,
          image: form.image,
        }),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok || json.success === false) {
        throw new Error(json.message || "Failed to add treatment.");
      }

      showNotification("Home treatment added successfully!", "success");
      await new Promise(r => setTimeout(r, 600));
      fetchAllData();
      closeModal();
    } catch (err: any) {
      showNotification(err.message || "An error occurred.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitUpdate = async () => {
    if (!activeTreatment) return;
    setIsSubmitting(true);
    try {
      console.log("Sending Update:", form);
      const res = await fetch(`${API_BASE_URL}/api/home_treatments/${activeTreatment.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          section_title: form.section_title,
          section_desc: form.section_desc,
          image: form.image,
        }),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok || json.success === false) {
        throw new Error(json.message || "Failed to update treatment.");
      }

      showNotification("Home treatment updated successfully!", "success");
      await new Promise(r => setTimeout(r, 600));
      fetchAllData();
      closeModal();
    } catch (err: any) {
      showNotification(err.message || "An error occurred.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitDelete = async (id: number) => {
    if (!confirm("Are you sure you want to remove this treatment from the homepage?")) return;
    try {
      console.log("Sending Delete:", id);
      const res = await fetch(`${API_BASE_URL}/api/home_treatments/${id}`, { method: "DELETE" });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.message || "Failed to delete treatment.");
      showNotification("Treatment removed successfully!", "success");
      await new Promise(r => setTimeout(r, 400));
      fetchAllData();
    } catch (err: any) {
      showNotification(err.message || "An error occurred.", "error");
    }
  };

  return (
    <>
      <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif">Manajemen Home Treatments</h1>
          <p className="text-gray-500 dark:text-slate-400 mt-1">Kelola bagian "Perawatan Pilihan Terbaik" di beranda.</p>
        </div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-primary text-white text-sm font-semibold rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap">
          <AddIcon />
          <span>Tambah Treatment</span>
        </button>
      </div>

      {notification && (
        <div className={`p-4 rounded-lg mb-6 text-sm ${notification.type === "success" ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300" : "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300"}`}>
          {notification.message}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          [...Array(4)].map((_, i) => <CardSkeleton key={i} />)
        ) : homeTreatments.length > 0 ? (
          homeTreatments.map(treatment => (
            <HomeTreatmentCard
              key={treatment.id}
              treatment={treatment}
              onEdit={openEdit}
              onDelete={submitDelete}
              onView={openView}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-10 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
            <p>Tidak ada 'Home Treatment' yang ditambahkan.</p>
          </div>
        )}
      </div>

      {modalType === "add" && (
        <AddTreatmentModal
          form={form}
          setForm={setForm}
          onSubmit={submitCreate}
          isSubmitting={isSubmitting}
          onClose={closeModal}
          allTreatments={allTreatments}
          homeTreatments={homeTreatments}
        />
      )}
      {modalType === "edit" && activeTreatment && (
        <EditTreatmentModal
          form={form}
          setForm={setForm}
          onSubmit={submitUpdate}
          isSubmitting={isSubmitting}
          onClose={closeModal}
        />
      )}
      {modalType === "view" && activeTreatment && (
        <ViewModal treatment={activeTreatment} onClose={closeModal} />
      )}
    </>
  );
};

const CardSkeleton = () => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden animate-pulse">
    <div className="w-full h-40 bg-slate-200 dark:bg-slate-700"></div>
    <div className="p-4"><div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div><div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div></div>
  </div>
);

const HomeTreatmentCard: React.FC<{ treatment: ApiHomeTreatment; onEdit: (t: ApiHomeTreatment) => void; onDelete: (id: number) => void; onView: (t: ApiHomeTreatment) => void; }> = ({ treatment, onEdit, onDelete, onView }) => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden flex flex-col group">
    <img src={createFullImageUrl(treatment.image)} alt={treatment.name} className="w-full h-40 object-contain p-2 bg-gray-50 dark:bg-slate-700/50" />
    <div className="p-4 flex-grow">
      <h3 className="font-bold text-brand-dark dark:text-slate-100">{treatment.name}</h3>
      <p className="text-sm text-gray-500 dark:text-slate-400 mt-1 line-clamp-2">{treatment.description}</p>
    </div>
    <div className="p-2 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-2">
      <button onClick={() => onView(treatment)} className="p-2 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"><ViewIcon /></button>
      <button onClick={() => onEdit(treatment)} className="p-2 text-xs font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-400 dark:hover:bg-blue-900" aria-label={`Edit ${treatment.name}`}><EditIcon /></button>
      <button onClick={() => onDelete(treatment.id)} className="p-2 text-xs font-medium text-red-600 bg-red-100 rounded-md hover:bg-red-200 dark:bg-red-900/50 dark:text-red-400 dark:hover:bg-red-900" aria-label={`Delete ${treatment.name}`}><DeleteIcon /></button>
    </div>
  </div>
);

const AddTreatmentModal: React.FC<{ form: any; setForm: any; onSubmit: () => void; isSubmitting: boolean; onClose: () => void; allTreatments: ApiAllTreatment[]; homeTreatments: ApiHomeTreatment[]; }> = ({ form, setForm, onSubmit, isSubmitting, onClose, allTreatments, homeTreatments }) => {
  const availableTreatments = allTreatments.filter(t => !homeTreatments.some(ht => ht.name === t.treatment_name));
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const treatment = allTreatments.find(t => t.id === parseInt(selectedId, 10));
    if (treatment) {
      setForm(prev => ({
        ...prev,
        name: treatment.treatment_name,
        description: treatment.description,
      }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b dark:border-slate-700"><h2 className="text-xl font-bold">Tambah Home Treatment</h2><button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><CloseIcon /></button></div>
        <form onSubmit={e => { e.preventDefault(); onSubmit(); }} className="p-6 space-y-4">
          <div>
            <label htmlFor="treatmentId" className="block text-sm font-medium">Pilih Treatment</label>
            <select id="treatmentId" name="treatmentId" value={availableTreatments.find(t => t.treatment_name === form.name)?.id || ""} onChange={handleSelectChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600">
              <option value="" disabled>-- Pilih salah satu --</option>
              {availableTreatments.map(t => (<option key={t.id} value={t.id}>{t.treatment_name}</option>))}
            </select>
          </div>
          <div>
            <label htmlFor="image" className="block text-sm font-medium">Image URL</label>
            <input id="image" name="image" value={form.image} onChange={handleChange} placeholder="https://..." className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label htmlFor="section_title" className="block text-sm font-medium">Section Title</label>
            <input id="section_title" name="section_title" value={form.section_title} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label htmlFor="section_desc" className="block text-sm font-medium">Section Description</label>
            <textarea id="section_desc" name="section_desc" value={form.section_desc} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium">Description</label>
            <textarea id="description" name="description" value={form.description} onChange={handleChange} rows={2} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div className="flex justify-end gap-4 pt-4 border-t dark:border-slate-700">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md border">Batal</button>
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-white bg-brand-primary rounded-md disabled:bg-gray-400">{isSubmitting ? "Menambahkan..." : "Tambah"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const EditTreatmentModal: React.FC<{ form: any; setForm: any; onSubmit: () => void; isSubmitting: boolean; onClose: () => void; }> = ({ form, setForm, onSubmit, isSubmitting, onClose }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b dark:border-slate-700"><h2 className="text-xl font-bold">Edit Home Treatment</h2><button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><CloseIcon /></button></div>
        <form onSubmit={e => { e.preventDefault(); onSubmit(); }} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div>
            <label htmlFor="name" className="block text-sm font-medium">Treatment Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium">Description</label>
            <textarea id="description" name="description" value={form.description} onChange={handleChange} required rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label htmlFor="image" className="block text-sm font-medium">Image URL</label>
            <input id="image" name="image" value={form.image} onChange={handleChange} placeholder="https://..." className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
            {form.image && <img src={createFullImageUrl(form.image)} alt="Preview" className="mt-2 h-20 w-auto object-contain rounded" />}
          </div>
          <div>
            <label htmlFor="section_title" className="block text-sm font-medium">Section Title</label>
            <input id="section_title" name="section_title" value={form.section_title} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label htmlFor="section_desc" className="block text-sm font-medium">Section Description</label>
            <textarea id="section_desc" name="section_desc" value={form.section_desc} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div className="flex justify-end gap-4 pt-4 border-t dark:border-slate-700">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md border">Batal</button>
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-white bg-brand-primary rounded-md disabled:bg-gray-400">{isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ViewModal: React.FC<{ treatment: ApiHomeTreatment; onClose: () => void; }> = ({ treatment, onClose }) => (
  <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
      <div className="flex justify-between items-center p-4 border-b dark:border-slate-700"><h2 className="text-xl font-bold">{treatment.name}</h2><button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><CloseIcon /></button></div>
      <div className="p-6 space-y-4">
        <img src={createFullImageUrl(treatment.image)} alt={treatment.name} className="w-full h-auto max-h-64 object-contain rounded-md" />
        <div><strong>Treatment Name:</strong> {treatment.name}</div>
        <div><strong>Description:</strong> {treatment.description}</div>
        <div><strong>Section Title:</strong> {treatment.section_title}</div>
        <div><strong>Section Description:</strong> {treatment.section_desc}</div>
      </div>
    </div>
  </div>
);

export default HomeTreatmentsPage;