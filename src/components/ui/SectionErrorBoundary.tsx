import { Component, ErrorInfo, ReactNode } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

interface Props {
  children: ReactNode
  sectionName?: string
}

interface State {
  hasError: boolean
}

export class SectionErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  }

  public static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`Error en sección ${this.props.sectionName || 'desconocida'}:`, error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="py-12 px-6 my-8 max-w-2xl mx-auto bg-[#12131a] border border-red-500/40 font-mono text-xs">
          <div className="flex items-center gap-2 text-red-400 mb-2">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span className="font-bold font-['Orbitron']">
              CRITICAL_ERR: MODULE_LOAD_FAILURE [{this.props.sectionName || 'SECTION'}]
            </span>
          </div>
          <p className="text-[#b9cacb] mb-4">
            Se produjo una excepción no controlada en el renderizado de esta sección.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-4 py-2 bg-red-500/20 border border-red-500/60 text-red-300 hover:bg-red-500/40 transition-colors flex items-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" /> REBOOT_MODULE
          </button>
        </div>
      )
    }

    return this.props.children
  }
}