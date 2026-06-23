import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useToast } from '../components/Toast';
import ProjectForm from '../components/ProjectForm';
import { formatDate, formatDuration } from '../utils/format';
import { Plus, Edit2, Trash2, CheckCircle, Circle, ChevronRight, Clock } from 'lucide-react';

function ProjectCard({ project, stats, onEdit, onDelete, onToggle, onOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="project-card" style={{ position: 'relative' }}>
      <div className="project-accent-bar" style={{ background: project.color }} />
      <div style={{ flex: 1 }} onClick={onOpen}>
        <div className="row-between">
          <div className="project-name" style={{ textDecoration: project.completed ? 'line-through' : 'none', opacity: project.completed ? 0.5 : 1 }}>
            {project.name}
          </div>
          <ChevronRight size={16} color="var(--text-3)" />
        </div>
        {project.description && (
          <div className="project-meta" style={{ marginTop: 2 }}>{project.description}</div>
        )}
        <div className="row" style={{ marginTop: 8, gap: 12 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-3)' }}>
            <Clock size={11} />
            {formatDuration(stats.totalMs)}
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>
            {stats.count} sessão{stats.count !== 1 ? 'ões' : ''}
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>
            {formatDate(project.createdAt)}
          </span>
        </div>
        {project.completed && (
          <div className="badge badge-success" style={{ marginTop: 8 }}>
            <CheckCircle size={10} style={{ marginRight: 4 }} /> Concluído
          </div>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
        <button className="btn-icon" onClick={e => { e.stopPropagation(); onToggle(); }} title={project.completed ? 'Reabrir' : 'Marcar como concluído'}>
          {project.completed ? <CheckCircle size={18} color="var(--success)" /> : <Circle size={18} color="var(--text-3)" />}
        </button>
        <button className="btn-icon" onClick={e => { e.stopPropagation(); onEdit(); }} title="Editar">
          <Edit2 size={15} />
        </button>
        <button className="btn-icon" onClick={e => { e.stopPropagation(); onDelete(); }} title="Excluir" style={{ color: 'var(--danger)' }}>
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}

export default function Projects({ onOpenProject }) {
  const { data, createProject, updateProject, deleteProject, toggleComplete, getProjectStats } = useData();
  const toast = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [filter, setFilter] = useState('all'); // all | active | completed

  const filtered = data.projects.filter(p => {
    if (filter === 'active') return !p.completed;
    if (filter === 'completed') return p.completed;
    return true;
  });

  const handleDelete = (project) => {
    if (!window.confirm(`Excluir "${project.name}"? As sessões também serão removidas.`)) return;
    deleteProject(project.id);
    toast('Projeto excluído', 'info');
  };

  const handleSave = (values) => {
    if (editProject) {
      updateProject(editProject.id, values);
      toast('Projeto atualizado ✓', 'success');
    } else {
      createProject(values.name, values.description, values.color);
      toast('Projeto criado! 🎨', 'success');
    }
    setEditProject(null);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Projetos</h1>
        <button className="btn btn-primary" style={{ padding: '9px 14px' }} onClick={() => setShowForm(true)}>
          <Plus size={16} /> Novo
        </button>
      </div>

      {/* Filter tabs */}
      <div className="row" style={{ gap: 8, marginBottom: 16 }}>
        {[['all','Todos'],['active','Ativos'],['completed','Concluídos']].map(([val, label]) => (
          <button
            key={val}
            onClick={() => setFilter(val)}
            style={{
              padding: '6px 14px',
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 600,
              background: filter === val ? 'var(--accent)' : 'var(--bg-elevated)',
              color: filter === val ? '#fff' : 'var(--text-2)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🖼️</div>
          <div className="empty-state-title">
            {filter === 'completed' ? 'Nenhum projeto concluído' : 'Nenhum projeto ainda'}
          </div>
          <div className="empty-state-desc">
            {filter === 'all' ? 'Crie seu primeiro projeto para começar a monitorar suas horas.' : ''}
          </div>
          {filter === 'all' && (
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setShowForm(true)}>
              Criar projeto
            </button>
          )}
        </div>
      ) : (
        <div className="stack">
          {filtered.map(p => (
            <ProjectCard
              key={p.id}
              project={p}
              stats={getProjectStats(p.id)}
              onEdit={() => { setEditProject(p); setShowForm(true); }}
              onDelete={() => handleDelete(p)}
              onToggle={() => {
                toggleComplete(p.id);
                toast(p.completed ? 'Projeto reaberto' : 'Projeto concluído! 🎉', 'success');
              }}
              onOpen={() => onOpenProject(p.id)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <ProjectForm
          project={editProject}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditProject(null); }}
        />
      )}
    </div>
  );
}
