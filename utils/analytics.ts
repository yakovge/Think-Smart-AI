/**
 * Analytics utility for tracking user events and performance metrics
 * Provides a singleton pattern for consistent analytics across the application
 */

interface PerformanceEntryExtended extends PerformanceEntry {
  hadRecentInput?: boolean
  processingStart?: number
}

interface AnalyticsEvent {
  name: string
  properties?: Record<string, any>
  timestamp: number
  sessionId: string
}

interface UserAnalytics {
  userId: string
  events: AnalyticsEvent[]
  sessionDuration: number
  pagesVisited: string[]
  lastActivity: Date
}

class Analytics {
  private static instance: Analytics
  private events: AnalyticsEvent[] = []
  private sessionId: string
  private startTime: number
  private isInitialized = false

  private constructor() {
    this.sessionId = this.generateSessionId()
    this.startTime = Date.now()
  }

  static getInstance(): Analytics {
    if (!Analytics.instance) {
      Analytics.instance = new Analytics()
    }
    return Analytics.instance
  }

  /**
   * Initialize analytics with user data
   */
  init(userId?: string): void {
    if (this.isInitialized) return

    this.isInitialized = true
    
    // Track page load performance
    this.trackPageLoad()
    
    // Set up performance monitoring
    this.setupPerformanceMonitoring()
    
    // Track initial page view
    this.trackEvent('page_view', {
      page: window.location.pathname,
      userId: userId || 'anonymous'
    })
  }

  /**
   * Track a custom event
   */
  trackEvent(name: string, properties?: Record<string, any>): void {
    const event: AnalyticsEvent = {
      name,
      properties,
      timestamp: Date.now(),
      sessionId: this.sessionId
    }

    this.events.push(event)
    
    // In production, send to analytics service
    if (process.env.NODE_ENV === 'production') {
      this.sendToAnalytics(event)
    }
    
    // Log in development only
    if (process.env.NODE_ENV === 'development') {
      // Development logging removed for cleaner console
    }
  }

  /**
   * Track page load performance metrics
   */
  private trackPageLoad(): void {
    if (typeof window === 'undefined') return

    window.addEventListener('load', () => {
      setTimeout(() => {
        const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
        
        if (perfData) {
          this.trackEvent('page_load_performance', {
            loadTime: perfData.loadEventEnd - perfData.loadEventStart,
            domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
            firstPaint: this.getFirstPaint(),
            firstContentfulPaint: this.getFirstContentfulPaint(),
            largestContentfulPaint: this.getLargestContentfulPaint()
          })
        }
      }, 0)
    })
  }

  /**
   * Set up performance monitoring for Core Web Vitals
   */
  private setupPerformanceMonitoring(): void {
    if (typeof window === 'undefined') return

    // Monitor First Paint
    this.observeFirstPaint()
    
    // Monitor First Contentful Paint
    this.observeFirstContentfulPaint()
    
    // Monitor Largest Contentful Paint
    this.observeLargestContentfulPaint()
    
    // Monitor Cumulative Layout Shift
    this.observeCumulativeLayoutShift()
    
    // Monitor First Input Delay
    this.observeFirstInputDelay()
  }

  /**
   * Observe First Paint
   */
  private observeFirstPaint(): void {
    if ('performance' in window && 'getEntriesByType' in performance) {
      const paintEntries = performance.getEntriesByType('paint')
      const firstPaint = paintEntries.find(entry => entry.name === 'first-paint')
      
      if (firstPaint) {
        this.trackEvent('first_paint', {
          value: firstPaint.startTime
        })
      }
    }
  }

  /**
   * Observe First Contentful Paint
   */
  private observeFirstContentfulPaint(): void {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries()
          const fcp = entries[entries.length - 1]
          
          this.trackEvent('first_contentful_paint', {
            value: fcp.startTime
          })
          
          observer.disconnect()
        })
        
        observer.observe({ entryTypes: ['paint'] })
      } catch (e) {
        console.warn('FCP observation failed:', e)
      }
    }
  }

  /**
   * Observe Largest Contentful Paint
   */
  private observeLargestContentfulPaint(): void {
    if ('PerformanceObserver' in window) {
      try {
        let lcpValue = 0
        
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries()
          const lastEntry = entries[entries.length - 1] as PerformanceEntryExtended
          
          if (lastEntry && !lastEntry.hadRecentInput) {
            lcpValue = lastEntry.startTime
          }
        })
        
        observer.observe({ entryTypes: ['largest-contentful-paint'] })
        
        // Report LCP after a delay
        setTimeout(() => {
          this.trackEvent('largest_contentful_paint', {
            value: lcpValue
          })
        }, 5000)
      } catch (e) {
        console.warn('LCP observation failed:', e)
      }
    }
  }

  /**
   * Observe Cumulative Layout Shift
   */
  private observeCumulativeLayoutShift(): void {
    if ('PerformanceObserver' in window) {
      try {
        let clsValue = 0
        
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!(entry as PerformanceEntryExtended).hadRecentInput) {
              clsValue += (entry as any).value
            }
          }
        })
        
        observer.observe({ entryTypes: ['layout-shift'] })
        
        // Report CLS after a delay
        setTimeout(() => {
          this.trackEvent('cumulative_layout_shift', {
            value: clsValue
          })
        }, 5000)
      } catch (e) {
        console.warn('CLS observation failed:', e)
      }
    }
  }

  /**
   * Observe First Input Delay
   */
  private observeFirstInputDelay(): void {
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const fid = entry as PerformanceEntryExtended
            if (fid.hadRecentInput && fid.processingStart) {
              this.trackEvent('first_input_delay', {
                value: fid.processingStart - fid.startTime
              })
              observer.disconnect()
              break
            }
          }
        })
        
        observer.observe({ entryTypes: ['first-input'] })
      } catch (e) {
        console.warn('FID observation failed:', e)
      }
    }
  }

  /**
   * Get First Paint value
   */
  private getFirstPaint(): number {
    if ('performance' in window && 'getEntriesByType' in performance) {
      const paintEntries = performance.getEntriesByType('paint')
      const firstPaint = paintEntries.find(entry => entry.name === 'first-paint')
      return firstPaint ? firstPaint.startTime : 0
    }
    return 0
  }

  /**
   * Get First Contentful Paint value
   */
  private getFirstContentfulPaint(): number {
    if ('performance' in window && 'getEntriesByType' in performance) {
      const paintEntries = performance.getEntriesByType('paint')
      const fcp = paintEntries.find(entry => entry.name === 'first-contentful-paint')
      return fcp ? fcp.startTime : 0
    }
    return 0
  }

  /**
   * Get Largest Contentful Paint value
   */
  private getLargestContentfulPaint(): number {
    if ('performance' in window && 'getEntriesByType' in performance) {
      const lcpEntries = performance.getEntriesByType('largest-contentful-paint')
      const lastEntry = lcpEntries[lcpEntries.length - 1] as PerformanceEntryExtended
      return lastEntry && !lastEntry.hadRecentInput ? lastEntry.startTime : 0
    }
    return 0
  }

  /**
   * Generate a unique session ID
   */
  private generateSessionId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  /**
   * Send analytics data to external service
   */
  private sendToAnalytics(event: AnalyticsEvent): void {
    // In a real implementation, this would send to Google Analytics, Mixpanel, etc.
    // For now, we'll just store locally
    if (typeof window !== 'undefined') {
      const analytics = window.localStorage.getItem('analytics') || '[]'
      const events = JSON.parse(analytics)
      events.push(event)
      window.localStorage.setItem('analytics', JSON.stringify(events.slice(-100))) // Keep last 100 events
    }
  }

  /**
   * Get all tracked events
   */
  getEvents(): AnalyticsEvent[] {
    return [...this.events]
  }

  /**
   * Get session duration
   */
  getSessionDuration(): number {
    return Date.now() - this.startTime
  }

  /**
   * Clear all events (useful for testing)
   */
  clearEvents(): void {
    this.events = []
  }
}

// Export singleton instance
export const analytics = Analytics.getInstance()

// Export types for external use
export type { AnalyticsEvent, UserAnalytics } 