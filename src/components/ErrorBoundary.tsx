import React, { Component, ErrorInfo, ReactNode } from 'react';
import { ShieldAlert, RotateCcw, Trash2, Mail } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  confirmReset: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
      confirmReset: false,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
      confirmReset: false,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ChiRound ErrorBoundary caught error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleRetry = () => {
    this.setState({ hasError: false, errorMessage: '', confirmReset: false });
  };

  private handleResetCache = () => {
    try {
      Object.keys(localStorage)
        .filter((key) => key.startsWith('chiround_'))
        .forEach((key) => localStorage.removeItem(key));
    } catch {
      // Ignore storage access errors during recovery
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-[#0B192C] text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white text-slate-900 rounded-3xl shadow-2xl border border-[#E5B842]/40 overflow-hidden">
          <div className="bg-[#0B192C] text-white p-6 flex items-center gap-3 border-b border-[#1E3E62]">
            <div className="w-11 h-11 rounded-2xl bg-[#E5B842]/20 border border-[#E5B842]/40 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6 text-[#E5B842]" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg text-white">ChiRound Recovery Mode</h1>
              <p className="text-xs text-amber-200/80">Smart Savings. Simple Trust.</p>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <p className="text-xs text-slate-600 leading-relaxed">
              Something interrupted the screen while loading your club workspace. Your saved browser records were not deleted.
            </p>

            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-[11px] font-mono text-rose-800 break-words">
              {this.state.errorMessage}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={this.handleRetry}
                className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-semibold transition-colors"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={this.handleReload}
                className="py-2.5 px-3 rounded-xl bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#E5B842]" />
                <span>Reload App</span>
              </button>
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-2">
              {!this.state.confirmReset ? (
                <button
                  type="button"
                  onClick={() => this.setState({ confirmReset: true })}
                  className="w-full py-2 px-3 rounded-xl text-xs font-medium text-rose-700 hover:bg-rose-50 border border-rose-200 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Reset Local Cache & Restore Demo</span>
                </button>
              ) : (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
                  <p className="text-[11px] text-amber-900 font-medium">
                    Confirm resetting local ChiRound browser data to fresh seed records?
                  </p>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => this.setState({ confirmReset: false })}
                      className="px-3 py-1 text-xs text-slate-600 hover:text-slate-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={this.handleResetCache}
                      className="px-3 py-1 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-lg"
                    >
                      Confirm Reset
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 text-center">
              <a
                href="mailto:chimwandakayz@gmail.com?subject=ChiRound%20Error%20Report"
                className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 hover:text-[#0B192C] font-medium"
              >
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Support: chimwandakayz@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
