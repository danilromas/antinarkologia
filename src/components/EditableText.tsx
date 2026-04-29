import { ElementType } from 'react';
import { useSiteTexts } from '../lib/siteTexts';

interface EditableTextProps {
  textKey: string;
  fallback: string;
  as?: ElementType;
  className?: string;
}

export default function EditableText({
  textKey,
  fallback,
  as: Tag = 'span',
  className
}: EditableTextProps) {
  const { t, editMode, canEdit, updateText, savingKey } = useSiteTexts();
  const value = t(textKey, fallback);

  const handleEdit = async () => {
    const nextValue = window.prompt(`Редактирование: ${textKey}`, value);
    if (nextValue === null || nextValue === value) {
      return;
    }
    await updateText(textKey, nextValue);
  };

  if (!(editMode && canEdit)) {
    return <Tag className={className}>{value}</Tag>;
  }

  return (
    <span className="inline-flex items-center gap-2">
      <Tag className={className}>{value}</Tag>
      <button
        type="button"
        onClick={handleEdit}
        className="text-xs px-2 py-1 rounded border border-blue-300 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
      >
        {savingKey === textKey ? 'Сохранение...' : 'Редактировать'}
      </button>
    </span>
  );
}
