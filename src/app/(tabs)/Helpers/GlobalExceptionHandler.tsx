// ExceptionHandler.tsx
import React, { useEffect, useRef } from "react";
import { LogBox } from "react-native";
import { useGlobalModals } from "./GlobalModal";

declare const ErrorUtils: {
  getGlobalHandler: () => (e: any, isFatal?: boolean) => void;
  setGlobalHandler: (fn: (e: any, isFatal?: boolean) => void) => void;
};

class RenderBoundary extends React.Component<
  { children: React.ReactNode; onRenderError: (e: any) => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any) {
    this.props.onRenderError(error);
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function GlobalExceptionHandler({
  children,
}: {
  children: React.ReactNode;
}) {
  const { showErrorDialogue } = useGlobalModals();
  const showErrorRef = useRef(showErrorDialogue);
  showErrorRef.current = showErrorDialogue;

  useEffect(() => {
    if (__DEV__) {
      LogBox.ignoreAllLogs();
    }

    const onException = (e: any) => {
      try {
        showErrorRef.current(e);
      } catch {}
    };

    ErrorUtils.setGlobalHandler((e) => {
      onException(e);
    });

    try {
      const hermes = (globalThis as any).HermesInternal;
      if (hermes?.enablePromiseRejectionTracker) {
        hermes.enablePromiseRejectionTracker({
          allRejections: true,
          onUnhandled: (_id: number, e: any) => onException(e),
          onHandled: () => {},
        });
      }
    } catch {}
  }, []);

  return <RenderBoundary onRenderError={(e) => {}}>{children}</RenderBoundary>;
}
