import { Component, ReactNode } from 'react';
import { StatusView } from '@/components/StatusView';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <StatusView message="Something went wrong." retryLabel="Try again"
        onRetry={() => this.setState({ failed: false })} />
    );
  }
}