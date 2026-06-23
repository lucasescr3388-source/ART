import React, { useState } from 'react';
import Modal from './Modal';
import { Check } from 'lucide-react';
import { PROJECT_COLORS } from '../utils/format';

export default function ProjectForm({ project, onSave, onClose }) {
  const [name, setName] = useState(project?.name || '');
  const [description, setDescription] = useState(project?.description || '');
  const [color, setColor] = useState(project?.color || PROJECT_COLORS[0]);

  const handleSave = () => {
    if (!name.trim()) return;
    onSave({ name: name.trim(), description: description.trim(), color });
    onClose();
  };

  return (
    <Modal title={project ? 'Editar Projeto' : 'Novo Projeto'} onClose={onClose}>
      <div className="stack">
        <div className="field">
          <label>Nome do projeto</label>
          <input
            className="input"
            placeholder="Ex: Série Aquarela Urbana"
            value={name}
            onChange={e => setName(e.target.value)}
            autoFocus
          />
        </div>

        <div className="field">
          <label>Descrição (opcional)</label>
          <textarea
            className="input"
            placeholder="O que você vai criar neste projeto?"
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        <div className="field">
          <label>Cor</label>
          <div className="color-picker">
            {PROJECT_COLORS.map(c => (
              <button
                key={c}
                className={`color-swatch${color === c ? ' selected' : ''}`}
                style={{ background: c }}
                onClick={() => setColor(c)}
              >
                {color === c && <Check size={14} color="#fff" strokeWidth={3} />}
              </button>
            ))}
          </div>
        </div>

        <div className="row" style={{ gap: 10, marginTop: 8 }}>
          <button className="btn btn-secondary btn-full" onClick={onClose}>Cancelar</button>
          <button
            className="btn btn-primary btn-full"
            onClick={handleSave}
            disabled={!name.trim()}
          >
            {project ? 'Salvar' : 'Criar projeto'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
