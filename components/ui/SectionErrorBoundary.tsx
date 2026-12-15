"use client";

import React from "react";

interface SectionErrorBoundaryProps {
  name: string;
  children: React.ReactNode;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
}

/**
 * Error Boundary cho từng section dùng dữ liệu ngoài:
 * Nếu section lỗi khi render, tự ẩn section đó (trả null) thay vì làm sập cả trang.
 */
export class SectionErrorBoundary extends React.Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SectionErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.warn(`[SectionErrorBoundary:${this.props.name}]`, error.message);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}
