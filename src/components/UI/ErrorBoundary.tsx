import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * 应用级错误边界：子组件渲染崩溃时显示友好的错误页，而非白屏。
 */
class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-dark-950 px-4">
          <div className="text-center max-w-md">
            <div className="text-5xl mb-4">🍸</div>
            <h1 className="text-xl font-serif text-white mb-2">出错了</h1>
            <p className="text-gray-400 text-sm mb-6">
              应用遇到了意外错误
              {this.state.error?.message && (
                <span className="block mt-2 text-xs text-gray-500 break-all">{this.state.error.message}</span>
              )}
            </p>
            <button
              onClick={this.handleReset}
              className="px-5 py-2 bg-gold-500/20 text-gold-400 rounded-lg hover:bg-gold-500/30 transition-colors"
            >
              重试
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
