import { useState, useEffect, useCallback } from 'react';

import { type Detection } from '@/types'

const PAGE_SIZE = 100;
const API_ENDPOINT = 'https://front.heyering.com';

export function useDetections() {
    const [data, setData] = useState<Detection[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    const fetchDetections = useCallback(async (page: number) => {
        setIsError(false);

        try {
            const response = await fetch(`${API_ENDPOINT}/detections?page=${page}&limit=${PAGE_SIZE}`, {
                headers: {
                    'Authorization': 'eye-am-hiring'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setData(result)
        } catch (error) {
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    }, [])

    useEffect(() => {
        fetchDetections(0);
    }, [fetchDetections]);

    return { data, isLoading, isError, fetchDetections };
};