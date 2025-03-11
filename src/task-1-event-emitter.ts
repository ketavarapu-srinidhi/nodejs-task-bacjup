class EventEmitter {
  private events: { [key: string]: Function[] } = {};

  on(eventName: string, listener: Function): void {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(listener);
  }

  off(eventName: string, listener: Function): void {
    if (!this.events[eventName]) return;
    this.events[eventName] = this.events[eventName].filter(fn => fn !== listener);
  }

  emit(eventName: string, ...args: any[]): boolean {
    if (!this.events[eventName] || this.events[eventName].length === 0) {
      return false; // Explicitly return false when no listeners exist
    }
    this.events[eventName].forEach(listener => listener(...args));
    return true; // Return true when at least one listener is called
  }

  once(eventName: string, listener: Function): void {
    const onceWrapper = (...args: any[]) => {
      this.off(eventName, onceWrapper);
      listener(...args);
    };
    this.on(eventName, onceWrapper);
  }

  listenerCount(eventName: string): number {
    return this.events[eventName] ? this.events[eventName].length : 0;
  }

  rawListeners(eventName: string): Function[] {
    return this.events[eventName] || [];
  }

  removeListener(eventName: string, listener: Function): void {
    this.off(eventName, listener);
  }
}

export { EventEmitter };