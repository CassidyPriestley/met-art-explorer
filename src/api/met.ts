import { metClient } from './client';
import { Department, DepartmentsResponse, MetObject, SearchResponse } from './types';

export async function getDepartments(): Promise<Department[]> {
  const { data } = await metClient.get<DepartmentsResponse>('/v1/departments');
  return data.departments;
}

export async function getObject(id: number): Promise<MetObject> {
  const { data } = await metClient.get<MetObject>(`/v1/objects/${id}`);
  return data;
}

export async function searchObjectIds(
  query: string,
  offset: number = 0,
  limit: number = 20,
): Promise<{ ids: number[]; total: number }> {
  const trimmed = query.trim();
  if (trimmed === '') return { ids: [], total: 0 };
  const { data } = await metClient.get<SearchResponse>('/v1.1/search', {
    params: { q: trimmed, offset, limit, hasImages: true },
  });
  return { ids: data.objectIDs ?? [], total: data.total };
}

export async function getDepartmentHighlightIds(
  departmentId: number,
  limit = 20,
): Promise<number[]> {
  const { data } = await metClient.get<SearchResponse>('/v1.1/search', {
    params: { departmentId, isHighlight: true, hasImages: true, limit },
  });
  return data.objectIDs ?? [];
}

export async function getObjects(ids: number[]): Promise<MetObject[]> {
  const results = await Promise.allSettled(ids.map((id) => getObject(id)));
  return results
    .filter((r): r is PromiseFulfilledResult<MetObject> => r.status === 'fulfilled')
    .map((r) => r.value)
    .filter((artwork) => artwork.primaryImageSmall !== '');
}
