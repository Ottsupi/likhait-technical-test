/**
 * Custom hook for managing category options
 * Editor auto formats to 4 spaces
 * Not really in the mood to fight it rn
 */

import { useState, useEffect } from "react";
import { fetchCategories } from "../services/api";
import { Category } from "../types";

export function useCategoryOptions() {
    const [categoryOptions, setCategoryOptions] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        async function loadCategories() {
            try {
                setIsLoading(true);
                const data = await fetchCategories();
                setCategoryOptions(data);
            } catch (err) {
                setError(err instanceof Error ? err : new Error("Failed to fetch categories"));
            } finally {
                setIsLoading(false);
            }
        }

        loadCategories();
    }, []);

    return { categoryOptions, isLoading, error };
}
