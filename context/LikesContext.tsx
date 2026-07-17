import React, { createContext, useContext, useState, useEffect } from 'react';

interface LikesContextType {
  likedIds: string[];
  isLiked: (beatId: string) => boolean;
  toggleLike: (beatId: string) => void;
}

const LikesContext = createContext<LikesContextType | undefined>(undefined);

export const LikesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [likedIds, setLikedIds] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('wavs_likes');
    if (stored) setLikedIds(JSON.parse(stored));
  }, []);

  const persist = (ids: string[]) => {
    setLikedIds(ids);
    localStorage.setItem('wavs_likes', JSON.stringify(ids));
  };

  const isLiked = (beatId: string) => likedIds.includes(beatId);

  const toggleLike = (beatId: string) => {
    persist(likedIds.includes(beatId) ? likedIds.filter(id => id !== beatId) : [...likedIds, beatId]);
  };

  return (
    <LikesContext.Provider value={{ likedIds, isLiked, toggleLike }}>
      {children}
    </LikesContext.Provider>
  );
};

export const useLikes = () => {
  const context = useContext(LikesContext);
  if (context === undefined) {
    throw new Error('useLikes must be used within a LikesProvider');
  }
  return context;
};
