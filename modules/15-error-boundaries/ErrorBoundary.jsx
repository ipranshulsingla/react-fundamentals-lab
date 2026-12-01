import { Component } from 'react';

/**
 * 🛠 Task A: <ErrorBoundary fallback={(error, reset) => ...} onError={fn}>children</ErrorBoundary>
 * Needs: state, static getDerivedStateFromError, componentDidCatch, a reset function.
 */
export default class ErrorBoundary extends Component {
  render() {
    return this.props.children;
  }
}
