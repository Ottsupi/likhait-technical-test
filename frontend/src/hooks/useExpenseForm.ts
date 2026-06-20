/**
 * Custom hook for managing expense form state and validation
 */

import { useState } from "react";
import { Category, ExpenseFormData } from "../types";
import { formatDate } from "../utils/expenseUtils";
import { uncategorized } from "../constants/categories";

interface UseExpenseFormProps {
  initialData?: Partial<ExpenseFormData>;
  onSubmit: (data: ExpenseFormData) => Promise<void>;
}

export function useExpenseForm({ initialData, onSubmit }: UseExpenseFormProps) {
  const [formData, setFormData] = useState<ExpenseFormData>({
    payer_name: initialData?.payer_name || "",
    amount: initialData?.amount || "",
    description: initialData?.description || "",
    category: initialData?.category || uncategorized,
    date: initialData?.date || formatDate(new Date()),
  });

  const [errors, setErrors] = useState<Partial<ExpenseFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const errorCategory: Category = {
    id: 0,
    name: "Category is required",
    emoji_icon: "",
  }

  const handleChange = (field: keyof ExpenseFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ExpenseFormData> = {};

    if (!formData.payer_name.trim()) {
      newErrors.description = "Payer Name is required";
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    // Needs validation pattern refactoring to return an error string
    if (!formData.category || formData.category == uncategorized) {
      newErrors.category = uncategorized;
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      // Reset form on success
      setFormData({
        payer_name: "",
        amount: "",
        description: "",
        category: errorCategory,
        date: formatDate(new Date()),
      });
      setErrors({});
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      payer_name: initialData?.payer_name || "",
      amount: initialData?.amount || "",
      description: initialData?.description || "",
      category: initialData?.category || uncategorized,
      date: initialData?.date || formatDate(new Date()),
    });
    setErrors({});
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
  };
}
