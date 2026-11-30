"use client";

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

import { dummyDocumentations } from "@/data/documentations";
import type { Documentation } from "@/types/documentation";

interface DocumentationContextType {
  documentations: Documentation[];
  setDocumentations: Dispatch<SetStateAction<Documentation[]>>;
}

const DocumentationContext = createContext<
  DocumentationContextType | undefined
>(undefined);

interface DocumentationProviderProps {
  children: ReactNode;
}

export function DocumentationProvider({
  children,
}: DocumentationProviderProps) {
  const [documentations, setDocumentations] =
    useState<Documentation[]>(dummyDocumentations);

  return (
    <DocumentationContext.Provider
      value={{ documentations, setDocumentations }}
    >
      {children}
    </DocumentationContext.Provider>
  );
}

export function useDocumentations() {
  const context = useContext(DocumentationContext);

  if (!context) {
    throw new Error(
      "useDocumentations harus digunakan di dalam DocumentationProvider."
    );
  }

  return context;
}