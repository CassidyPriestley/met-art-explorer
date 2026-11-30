import { MetObject } from '@/api/types';
import { useState } from 'react';

export function useArtworkSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<MetObject[]>([]);
  const [nextOffset, setNextOffset] = useState(0);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const search = (query: string) => {};
  const loadMore = () => {};

  return { results, isLoading, isLoadingMore, hasSearched, search, loadMore };
}
