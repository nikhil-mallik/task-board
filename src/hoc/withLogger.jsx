// Higher-order component that logs lifecycle events for wrapped UI components.
import { useEffect, useRef } from 'react';
import { LOGGER_LABELS } from '../constants/appConstants';

/**
 * Higher-Order Component (HOC) that logs component lifecycle events (mount and updates).
 * @param {React.ComponentType} WrappedComponent - The component to be wrapped.
 * @returns {React.ComponentType} The wrapped component with logging behavior.
 */
function withLogger(WrappedComponent) {
  const componentName = WrappedComponent.displayName || WrappedComponent.name || LOGGER_LABELS.DEFAULT_NAME;

  function WithLoggerComponent(props) {
    const isMountedRef = useRef(false);

    // Logs only on mount
    useEffect(() => {
      console.log(`${LOGGER_LABELS.PREFIX} ${componentName} ${LOGGER_LABELS.MOUNTED}`);
      isMountedRef.current = true;
    }, []);

    // Logs on every render after the initial mount
    useEffect(() => {
      if (isMountedRef.current) {
        console.log(`${LOGGER_LABELS.PREFIX} ${componentName} ${LOGGER_LABELS.UPDATED}`);
      }
    });

    return <WrappedComponent {...props} />;
  }

  WithLoggerComponent.displayName = `WithLogger(${componentName})`;
  return WithLoggerComponent;
}

export default withLogger;
