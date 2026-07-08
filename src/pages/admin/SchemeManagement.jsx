import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSchemes } from '../../context/SchemeContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import './Admin.css';

const SchemeManagement = () => {
    const navigate = useNavigate();
    const { isAdmin } = useAuth();
    const { getAllSchemesAdmin, addScheme, updateScheme, deleteScheme } = useSchemes();
    const [schemes, setSchemes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingScheme, setEditingScheme] = useState(null);
    const [formData, setFormData] = useState({
        name: '', description: '', category: '', benefits: '',
        ageMin: '', ageMax: '', incomeMax: '',
        targetGenders: [], targetCategories: [], targetStates: [],
        documents: '', applicationProcess: '', officialLink: '', status: 'active'
    });

    const categoryOptions = [
        { value: 'Education', label: 'Education' },
        { value: 'Health', label: 'Health' },
        { value: 'Agriculture', label: 'Agriculture' },
        { value: 'Women', label: 'Women & Child' },
        { value: 'Employment', label: 'Employment' },
        { value: 'Housing', label: 'Housing' },
        { value: 'Social Security', label: 'Social Security' }
    ];

    useEffect(() => {
        const checkAndLoad = async () => {
            const admin = await isAdmin();
            if (!admin) { navigate('/'); return; }
            const data = await getAllSchemesAdmin();
            setSchemes(data);
            setLoading(false);
        };
        checkAndLoad();
    }, [isAdmin, navigate, getAllSchemesAdmin]);

    const resetForm = () => {
        setFormData({
            name: '', description: '', category: '', benefits: '',
            ageMin: '', ageMax: '', incomeMax: '',
            targetGenders: [], targetCategories: [], targetStates: [],
            documents: '', applicationProcess: '', officialLink: '', status: 'active'
        });
        setEditingScheme(null);
    };

    const openAddModal = () => { resetForm(); setModalOpen(true); };

    const openEditModal = (scheme) => {
        setEditingScheme(scheme);
        setFormData({
            name: scheme.name || '',
            description: scheme.description || '',
            category: scheme.category || '',
            benefits: scheme.benefits || '',
            ageMin: scheme.ageRange?.min || '',
            ageMax: scheme.ageRange?.max || '',
            incomeMax: scheme.incomeRange?.max || '',
            targetGenders: scheme.targetGenders || [],
            targetCategories: scheme.targetCategories || [],
            targetStates: scheme.targetStates || [],
            documents: scheme.documents?.join(', ') || '',
            applicationProcess: scheme.applicationProcess || '',
            officialLink: scheme.officialLink || '',
            status: scheme.status || 'active'
        });
        setModalOpen(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = {
            name: formData.name,
            description: formData.description,
            category: formData.category,
            benefits: formData.benefits,
            ageRange: { min: parseInt(formData.ageMin) || 0, max: parseInt(formData.ageMax) || 150 },
            incomeRange: { min: 0, max: parseInt(formData.incomeMax) || 10000000 },
            targetGenders: formData.targetGenders.length ? formData.targetGenders : ['All'],
            targetCategories: formData.targetCategories.length ? formData.targetCategories : ['All'],
            targetStates: formData.targetStates.length ? formData.targetStates : ['All'],
            documents: formData.documents.split(',').map(d => d.trim()).filter(Boolean),
            applicationProcess: formData.applicationProcess,
            officialLink: formData.officialLink,
            status: formData.status
        };

        if (editingScheme) {
            await updateScheme(editingScheme.id, data);
        } else {
            await addScheme(data);
        }
        const updated = await getAllSchemesAdmin();
        setSchemes(updated);
        setModalOpen(false);
        resetForm();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this scheme?')) {
            await deleteScheme(id);
            setSchemes(prev => prev.filter(s => s.id !== id));
        }
    };

    if (loading) return <div className="admin-page"><div className="container"><div className="skeleton" style={{ height: '400px' }}></div></div></div>;

    return (
        <div className="admin-page">
            <div className="container">
                <div className="management-header">
                    <div><Link to="/admin" className="back-link">← Back to Dashboard</Link><h1>Scheme Management</h1></div>
                    <Button onClick={openAddModal}>+ Add Scheme</Button>
                </div>

                <div className="recent-section">
                    <table className="admin-table">
                        <thead><tr><th>Name</th><th>Category</th><th>Status</th><th>Views</th><th>Actions</th></tr></thead>
                        <tbody>
                            {schemes.map(s => (
                                <tr key={s.id}>
                                    <td>{s.name}</td>
                                    <td><span className="badge badge-primary">{s.category}</span></td>
                                    <td><span className={`status-badge ${s.status}`}>{s.status}</span></td>
                                    <td>{s.views || 0}</td>
                                    <td>
                                        <button className="action-btn" onClick={() => openEditModal(s)}>✏️</button>
                                        <button className="action-btn delete" onClick={() => handleDelete(s.id)}>🗑️</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingScheme ? 'Edit Scheme' : 'Add Scheme'} size="lg">
                    <form onSubmit={handleSubmit} className="scheme-form">
                        <Input name="name" label="Scheme Name" value={formData.name} onChange={handleChange} required />
                        <Input type="textarea" name="description" label="Description" value={formData.description} onChange={handleChange} required />
                        <div className="form-row">
                            <Input type="select" name="category" label="Category" value={formData.category} onChange={handleChange} options={categoryOptions} required />
                            <Input type="select" name="status" label="Status" value={formData.status} onChange={handleChange} options={[{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }]} />
                        </div>
                        <div className="form-row">
                            <Input type="number" name="ageMin" label="Min Age" value={formData.ageMin} onChange={handleChange} />
                            <Input type="number" name="ageMax" label="Max Age" value={formData.ageMax} onChange={handleChange} />
                        </div>
                        <Input type="number" name="incomeMax" label="Max Income (₹)" value={formData.incomeMax} onChange={handleChange} />
                        <Input type="textarea" name="benefits" label="Benefits" value={formData.benefits} onChange={handleChange} />
                        <Input name="documents" label="Required Documents (comma separated)" value={formData.documents} onChange={handleChange} />
                        <Input type="textarea" name="applicationProcess" label="Application Process" value={formData.applicationProcess} onChange={handleChange} />
                        <Input name="officialLink" label="Official Website URL" value={formData.officialLink} onChange={handleChange} />
                        <div className="form-actions">
                            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                            <Button type="submit">{editingScheme ? 'Update' : 'Add'} Scheme</Button>
                        </div>
                    </form>
                </Modal>
            </div>
        </div>
    );
};

export default SchemeManagement;
