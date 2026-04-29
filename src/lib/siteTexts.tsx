import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { neon } from '@neondatabase/serverless';

type TextMap = Record<string, string>;

interface SiteTextsContextValue {
  t: (key: string, fallback: string) => string;
  ready: boolean;
  editMode: boolean;
  setEditMode: (enabled: boolean) => void;
  canEdit: boolean;
  authorizeEdit: (password: string) => boolean;
  updateText: (key: string, value: string) => Promise<boolean>;
  savingKey: string | null;
}

const SiteTextsContext = createContext<SiteTextsContextValue>({
  t: (_key, fallback) => fallback,
  ready: false,
  editMode: false,
  setEditMode: () => undefined,
  canEdit: false,
  authorizeEdit: () => false,
  updateText: async () => false,
  savingKey: null
});

const NEON_DATABASE_URL = import.meta.env.VITE_NEON_DATABASE_URL as string | undefined;
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'antinarkologia2025';
const DEFAULT_LOCALE = 'ru';
const EDIT_AUTH_KEY = 'site_texts_edit_auth';

export function SiteTextsProvider({ children }: { children: ReactNode }) {
  const [textMap, setTextMap] = useState<TextMap>({});
  const [ready, setReady] = useState(false);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [canEdit, setCanEdit] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    setCanEdit(localStorage.getItem(EDIT_AUTH_KEY) === '1');
  }, []);

  useEffect(() => {
    const load = async () => {
      if (!NEON_DATABASE_URL) {
        setReady(true);
        return;
      }

      try {
        const sql = neon(NEON_DATABASE_URL);
        const rows = await sql<{ key: string; value: string }[]>`
          select key, value
          from site_texts
          where locale = ${DEFAULT_LOCALE}
        `;

        const nextMap = rows.reduce<TextMap>((acc, row) => {
          acc[row.key] = row.value;
          return acc;
        }, {});

        setTextMap(nextMap);
      } catch (error) {
        console.error('Failed to load texts from Neon', error);
      } finally {
        setReady(true);
      }
    };

    load();
  }, []);

  const authorizeEdit = (password: string) => {
    if (password !== ADMIN_PASSWORD) {
      return false;
    }
    localStorage.setItem(EDIT_AUTH_KEY, '1');
    setCanEdit(true);
    return true;
  };

  const updateText = async (key: string, value: string) => {
    if (!NEON_DATABASE_URL) {
      return false;
    }

    const previousValue = textMap[key];
    setTextMap((prev) => ({ ...prev, [key]: value }));
    setSavingKey(key);

    try {
      const sql = neon(NEON_DATABASE_URL);
      await sql`
        insert into site_texts (key, locale, value)
        values (${key}, ${DEFAULT_LOCALE}, ${value})
        on conflict (key, locale)
        do update set value = excluded.value, updated_at = now()
      `;
      return true;
    } catch (error) {
      console.error('Failed to save text to Neon', error);
      setTextMap((prev) => ({ ...prev, [key]: previousValue ?? '' }));
      return false;
    } finally {
      setSavingKey(null);
    }
  };

  const value = useMemo<SiteTextsContextValue>(
    () => ({
      t: (key, fallback) => textMap[key] ?? fallback,
      ready,
      editMode,
      setEditMode,
      canEdit,
      authorizeEdit,
      updateText,
      savingKey
    }),
    [textMap, ready, editMode, canEdit, savingKey]
  );

  return <SiteTextsContext.Provider value={value}>{children}</SiteTextsContext.Provider>;
}

export function useSiteTexts() {
  return useContext(SiteTextsContext);
}
