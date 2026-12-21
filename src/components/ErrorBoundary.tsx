import React from 'react';
import { getPreferredAppLanguage } from '../utils/royalStorage';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  declare props: { children: React.ReactNode };
  state: ErrorBoundaryState;
  declare setState: (state: Partial<ErrorBoundaryState>) => void;

  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: ''
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected error'
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('[HABLAMOS ErrorBoundary]', error, info?.componentStack);
  }

  private handleReload = () => {
    try {
      this.setState({ hasError: false, errorMessage: '' });
      window.location.reload();
    } catch {
      window.location.href = '/';
    }
  };

  private handleRecoverHome = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const lang = getPreferredAppLanguage();
    const isRtl = lang === 'ar';

    const copy =
      lang === 'es'
        ? {
            title: 'Se produjo un problema inesperado',
            body: 'No te preocupes, tu progreso y tus datos guardados están seguros. Puedes volver a intentarlo o recargar la aplicación.',
            retry: 'Reintentar',
            reload: 'Recargar HABLAMOS'
          }
        : lang === 'en'
        ? {
            title: 'Something unexpected happened',
            body: 'Don’t worry—your saved progress and account data are safe. You can retry or reload the application.',
            retry: 'Try Again',
            reload: 'Reload HABLAMOS'
          }
        : {
            title: 'حدث خطأ غير متوقع في الواجهة',
            body: 'لا تقلق، بياناتك وتقدّمك التعليمي محفوظان بأمان. يمكنك المحاولة مجدداً أو إعادة تحميل التطبيق.',
            retry: 'المحاولة مجدداً',
            reload: 'إعادة تشغيل التطبيق'
          };

    return (
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="min-h-[100dvh] w-full bg-[#060E24] text-slate-100 flex items-center justify-center p-4"
      >
        <div className="max-w-md w-full rounded-3xl bg-[#0B1739] border border-[#D4AF37]/40 p-6 shadow-2xl text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-2xl">
            🛡️
          </div>
          <h1 className="text-lg font-extrabold text-white">{copy.title}</h1>
          <p className="text-sm text-slate-300 leading-relaxed">{copy.body}</p>
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              onClick={this.handleRecoverHome}
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#132556] hover:bg-[#1A316E] border border-white/15 text-sm font-bold text-slate-100 transition-colors"
            >
              {copy.retry}
            </button>
            <button
              type="button"
              onClick={this.handleReload}
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#ECC86A] text-[#071029] text-sm font-extrabold transition-transform active:scale-[0.98]"
            >
              {copy.reload}
            </button>
          </div>
        </div>
      </div>
    );
  }
}
export default ErrorBoundary;
