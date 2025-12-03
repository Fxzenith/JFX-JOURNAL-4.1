import React, { useEffect, useState, useRef, useMemo } from 'react';
import { 
  Grid, Layout, Search, Maximize2, Minimize2, X, 
  Plus, Trash2, Check, MousePointer2,
  ChevronDown, Save, FilePlus, Edit3, Star
} from 'lucide-react';
import TradingViewWidget from './TradingViewWidget';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface ChartGridProps {
  isDarkMode: boolean;
  isFocusMode?: boolean;
  onToggleFocus?: () => void;
  isCustomizeLayoutOpen: boolean;
  onToggleCustomizeLayout: (open: boolean) => void;
}

// --- CONFIG & CONSTANTS ---

const GRID_COLS = 12; // 12-column grid system
const ROW_HEIGHT = 60; // Base height unit for the editor visualizer (pixels)

// --- TYPES ---

interface CustomLayoutItem {
    i: string; // Unique ID
    x: number; // Grid Column Start (0-11)
    y: number; // Grid Row Start (0-Infinity)
    w: number; // Width in Columns (1-12)
    h: number; // Height in Rows (arbitrary units)
    symbol?: string; // Specific symbol for this slot (optional override)
}

interface ChartConfig {
    id: string;
    symbol: string;
    interval: string;
}

// --- HELPER COMPONENT: DRAGGABLE BOX (EDITOR ONLY) ---

interface EditorBoxProps {
    item: CustomLayoutItem;
    containerWidth: number;
    isSelected: boolean;
    onSelect: () => void;
    onChange: (newItem: CustomLayoutItem) => void;
    onDelete: () => void;
    isDarkMode: boolean;
}

const EditorBox: React.FC<EditorBoxProps> = ({ 
    item, 
    containerWidth, 
    isSelected, 
    onSelect, 
    onChange, 
    onDelete,
    isDarkMode 
}) => {
    const boxRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isResizing, setIsResizing] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const [startDim, setStartDim] = useState({ w: 0, h: 0, x: 0, y: 0 }); 

    const colWidth = containerWidth / GRID_COLS;

    const style = {
        left: item.x * colWidth,
        top: item.y * ROW_HEIGHT,
        width: item.w * colWidth,
        height: item.h * ROW_HEIGHT,
        zIndex: isDragging || isResizing || isSelected ? 50 : 10
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        onSelect();
        setIsDragging(true);
        setDragOffset({
            x: e.clientX - style.left,
            y: e.clientY - style.top
        });
    };

    const handleResizeDown = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        onSelect();
        setIsResizing(true);
        setStartDim({
            w: style.width,
            h: style.height,
            x: e.clientX,
            y: e.clientY
        });
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isDragging) {
                const newLeft = e.clientX - dragOffset.x;
                const newTop = e.clientY - dragOffset.y;
                
                const gridX = Math.max(0, Math.min(GRID_COLS - item.w, Math.round(newLeft / colWidth)));
                const gridY = Math.max(0, Math.round(newTop / ROW_HEIGHT));

                if (gridX !== item.x || gridY !== item.y) {
                    onChange({ ...item, x: gridX, y: gridY });
                }
            } else if (isResizing) {
                const deltaX = e.clientX - startDim.x;
                const deltaY = e.clientY - startDim.y;

                const newPixelW = Math.max(colWidth, startDim.w + deltaX);
                const newPixelH = Math.max(ROW_HEIGHT, startDim.h + deltaY);

                const gridW = Math.max(1, Math.min(GRID_COLS - item.x, Math.round(newPixelW / colWidth)));
                const gridH = Math.max(2, Math.round(newPixelH / ROW_HEIGHT));

                if (gridW !== item.w || gridH !== item.h) {
                    onChange({ ...item, w: gridW, h: gridH });
                }
            }
        };

        const handleMouseUp = () => {
            setIsDragging(false);
            setIsResizing(false);
        };

        if (isDragging || isResizing) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, isResizing, dragOffset, startDim, colWidth, item, onChange]);

    return (
        <div 
            ref={boxRef}
            style={style}
            onMouseDown={handleMouseDown}
            className={`absolute rounded-xl border-2 transition-all duration-75 cursor-move group flex flex-col overflow-hidden shadow-lg ${
                isDragging || isResizing ? 'opacity-90 scale-[1.01] shadow-2xl' : ''
            } ${
                isSelected 
                ? 'border-indigo-500 bg-indigo-500/10' 
                : isDarkMode ? 'border-zinc-700 bg-zinc-800/80 hover:border-zinc-500' : 'border-slate-300 bg-white/80 hover:border-slate-400'
            }`}
        >
            <div className="p-3 flex items-center justify-between pointer-events-none">
                <div className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${isSelected ? 'bg-indigo-500 text-white' : 'bg-black/10 dark:bg-white/10'}`}>
                    ID: {item.i}
                </div>
                <div className="flex gap-1 pointer-events-auto">
                    <button 
                        onClick={(e) => { e.stopPropagation(); onDelete(); }}
                        className="p-1.5 rounded-md hover:bg-rose-500 hover:text-white text-zinc-500 transition-colors"
                        title="Remove Chart"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>

            <div className="flex-1 flex items-center justify-center opacity-20 pointer-events-none">
                <Layout size={32} />
            </div>

            {(isDragging || isResizing || isSelected) && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-black/70 text-white text-xs font-mono font-bold px-2 py-1 rounded backdrop-blur-sm">
                        {item.w}x{item.h}
                    </div>
                </div>
            )}

            <div 
                onMouseDown={handleResizeDown}
                className={`absolute bottom-0 right-0 p-2 cursor-nwse-resize hover:text-indigo-500 transition-colors ${isSelected ? 'text-indigo-500' : 'text-zinc-400'}`}
            >
                <div className="w-4 h-4 border-b-2 border-r-2 border-current rounded-br-sm" />
            </div>
        </div>
    );
};

// --- LAYOUT EDITOR OVERLAY ---

const LayoutEditor = ({ 
    isOpen, 
    onClose, 
    onSave, 
    initialLayout, 
    isDarkMode,
    layoutName
}: { 
    isOpen: boolean, 
    onClose: () => void, 
    onSave: (layout: CustomLayoutItem[]) => void, 
    initialLayout: CustomLayoutItem[], 
    isDarkMode: boolean,
    layoutName: string
}) => {
    const [items, setItems] = useState<CustomLayoutItem[]>(initialLayout);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [containerWidth, setContainerWidth] = useState(1000);

    useEffect(() => {
        if (isOpen && containerRef.current) {
            setContainerWidth(containerRef.current.clientWidth);
            if (initialLayout.length === 0) {
                setItems([
                    { i: '1', x: 0, y: 0, w: 6, h: 8 },
                    { i: '2', x: 6, y: 0, w: 6, h: 8 },
                ]);
            } else {
                setItems(JSON.parse(JSON.stringify(initialLayout)));
            }
        }
    }, [isOpen, initialLayout]);

    useEffect(() => {
        if (!containerRef.current) return;
        const resizeObserver = new ResizeObserver(entries => {
            for (let entry of entries) {
                setContainerWidth(entry.contentRect.width);
            }
        });
        resizeObserver.observe(containerRef.current);
        return () => resizeObserver.disconnect();
    }, [isOpen]);

    const updateItem = (newItem: CustomLayoutItem) => {
        setItems(prev => prev.map(item => item.i === newItem.i ? newItem : item));
    };

    const deleteItem = (id: string) => {
        setItems(prev => prev.filter(item => item.i !== id));
        if (selectedId === id) setSelectedId(null);
    };

    const addItem = () => {
        const nextId = (items.length > 0 ? Math.max(...items.map(i => parseInt(i.i))) + 1 : 1).toString();
        const maxY = items.length > 0 ? Math.max(...items.map(i => i.y + i.h)) : 0;
        const newItem = { i: nextId, x: 0, y: maxY, w: 6, h: 6 };
        setItems([...items, newItem]);
        setSelectedId(nextId);
        setTimeout(() => {
            containerRef.current?.parentElement?.scrollTo({ top: 9999, behavior: 'smooth' });
        }, 100);
    };

    if (!isOpen) return null;

    const maxRow = Math.max(12, ...items.map(i => i.y + i.h + 2));

    return (
        <div className="fixed inset-0 z-[100] flex flex-col bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
            <div className={`h-18 shrink-0 flex items-center justify-between px-8 border-b ${isDarkMode ? 'bg-[#18181b] border-[#27272a] text-white' : 'bg-white border-slate-200 text-slate-900'}`}>
                <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-indigo-500/20 text-indigo-500 rounded-xl">
                        <Layout size={24} />
                    </div>

                </div>
                
                <div className="flex items-center gap-3">
                    <button 
                        onClick={addItem}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border transition-all ${isDarkMode ? 'border-zinc-700 hover:bg-zinc-800' : 'border-slate-300 hover:bg-slate-100'}`}
                    >
                        <Plus size={18} /> Add Chart
                    </button>
                    <div className="w-px h-8 bg-gray-500/20 mx-2" />
                    <button 
                        onClick={onClose}
                        className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
                    >
                        Discard
                    </button>
                    <button 
                        onClick={() => onSave(items)}
                        className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/20 transition-all active:scale-95 flex items-center gap-2"
                    >
                        <Check size={18} /> Apply Layout
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-auto p-8 relative flex justify-center custom-scrollbar bg-[radial-gradient(#444_1px,transparent_1px)] [background-size:20px_20px]">
                <div 
                    ref={containerRef}
                    className="w-full max-w-[1800px] relative transition-all duration-300"
                    style={{ height: maxRow * ROW_HEIGHT }}
                >
                    <div className="absolute inset-0 pointer-events-none z-0 grid grid-cols-12 h-full opacity-10">
                        {Array.from({ length: 12 }).map((_, i) => (
                            <div key={i} className={`border-r last:border-r-0 border-dashed ${isDarkMode ? 'border-zinc-100' : 'border-zinc-900'}`} />
                        ))}
                        <div className="absolute inset-0 flex flex-col">
                            {Array.from({ length: maxRow }).map((_, i) => (
                                <div key={i} className={`border-b border-dashed w-full ${isDarkMode ? 'border-zinc-100' : 'border-zinc-900'}`} style={{ height: ROW_HEIGHT }} />
                            ))}
                        </div>
                    </div>

                    {items.map(item => (
                        <EditorBox 
                            key={item.i} 
                            item={item} 
                            containerWidth={containerWidth}
                            isSelected={selectedId === item.i}
                            onSelect={() => setSelectedId(item.i)}
                            onChange={updateItem}
                            onDelete={() => deleteItem(item.i)}
                            isDarkMode={isDarkMode}
                        />
                    ))}
                    
                    {items.length === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
                            <div className="text-center p-8 rounded-3xl bg-zinc-900/50 backdrop-blur border border-zinc-700">
                                <MousePointer2 size={48} className="mx-auto mb-4 text-indigo-500" />
                                <h3 className="text-2xl font-bold mb-2">Canvas Empty</h3>
                                <p className="text-sm">Click "Add Chart" to start building your layout.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- HELPER COMPONENT: LAYOUT PRESETS MANAGER ---

const LayoutPresetsManager = ({
    layouts, activeLayoutName, onSelect, onRename, onSaveAs, onDelete, onNew, isDarkMode
}: {
    layouts: Record<string, any>,
    activeLayoutName: string,
    onSelect: (name: string) => void,
    onRename: (oldName: string, newName: string) => void,
    onSaveAs: (name: string) => void,
    onDelete: (name: string) => void,
    onNew: (name: string) => void,
    isDarkMode: boolean
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSaveAs = () => {
        const name = prompt("Save layout as:", `${activeLayoutName} Copy`);
        if (name && !layouts[name]) {
            onSaveAs(name);
            setIsOpen(false);
        } else if (name) {
            alert(`A layout named "${name}" already exists.`);
        }
    };
    
    const handleRename = () => {
        const name = prompt("Rename layout to:", activeLayoutName);
        if (name && !layouts[name]) {
            onRename(activeLayoutName, name);
            setIsOpen(false);
        } else if (name) {
            alert(`A layout named "${name}" already exists.`);
        }
    };

    const handleNew = () => {
        const name = prompt("Enter name for new layout:", "New Layout");
        if (name && !layouts[name]) {
            onNew(name);
            setIsOpen(false);
        } else if (name) {
            alert(`A layout named "${name}" already exists.`);
        }
    };

    const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete the "${activeLayoutName}" layout?`)) {
            onDelete(activeLayoutName);
            setIsOpen(false);
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${isDarkMode ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-300' : 'border-slate-200 hover:bg-slate-100 text-slate-600'}`}
            >
                <Grid size={14} /> 
                <span>{activeLayoutName}</span>
                <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className={`absolute top-full mt-2 w-64 rounded-xl border shadow-2xl z-50 overflow-hidden animate-in fade-in duration-150 zoom-in-95 ${isDarkMode ? 'bg-[#18181b] border-zinc-800 text-white' : 'bg-white border-slate-200'}`}>
                    <div className="p-2">
                        <p className="text-xs font-bold px-2 py-1">Manage Presets</p>
                         <button onClick={handleRename} className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover:bg-indigo-500/20 ${isDarkMode ? 'hover:text-white' : 'hover:text-indigo-700'}`}><Edit3 size={14}/> Rename Preset</button>
                        <button onClick={handleSaveAs} className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover:bg-indigo-500/20 ${isDarkMode ? 'hover:text-white' : 'hover:text-indigo-700'}`}><Save size={14}/> Save as Copy</button>
                        <button onClick={handleNew} className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover:bg-indigo-500/20 ${isDarkMode ? 'hover:text-white' : 'hover:text-indigo-700'}`}><FilePlus size={14}/> New Blank Preset</button>
                        <button onClick={handleDelete} disabled={Object.keys(layouts).length <= 1} className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover:bg-rose-500/20 disabled:opacity-50 disabled:hover:bg-transparent ${isDarkMode ? 'hover:text-white' : 'hover:text-rose-700'}`}><Trash2 size={14}/> Delete Preset</button>
                    </div>
                    <div className="border-t border-zinc-800/50 my-1"/>
                    <div className="p-2">
                         <p className="text-xs font-bold px-2 py-1">Switch Preset</p>
                        {Object.keys(layouts).map(name => (
                            <button key={name} onClick={() => { onSelect(name); setIsOpen(false); }} className={`w-full text-left flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-sm ${name === activeLayoutName ? `font-bold text-indigo-500 bg-indigo-500/10` : 'hover:bg-indigo-500/10'}`}>
                                {name}
                                {name === activeLayoutName && <Check size={16} />}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};


// --- MAIN CHART GRID COMPONENT ---
const WatchlistPanel = ({ isDarkMode, onSymbolClick }: { isDarkMode: boolean, onSymbolClick: (symbol: string) => void }) => {
    const watchlist = [
        { name: 'EUR/USD', symbol: 'FX:EURUSD' },
        { name: 'GBP/USD', symbol: 'FX:GBPUSD' },
        { name: 'USD/JPY', symbol: 'FX:USDJPY' },
        { name: 'Gold', symbol: 'OANDA:XAUUSD' },
        { name: 'US Oil', symbol: 'TVC:USOIL' },
        { name: 'Bitcoin', symbol: 'BITSTAMP:BTCUSD' },
        { name: 'Nasdaq 100', symbol: 'NASDAQ:NDX' },
    ];

    return (
        <div className={`w-64 h-full shrink-0 border-l ${isDarkMode ? 'bg-[#09090b] border-zinc-800' : 'bg-slate-50 border-slate-200'} p-4`}>
            <h2 className="text-lg font-bold mb-4">Watchlist</h2>
            <div className="flex flex-col gap-2">
                {watchlist.map(item => (
                    <button 
                        key={item.symbol}
                        onClick={() => onSymbolClick(item.symbol)}
                        className={`p-2 rounded-md text-left text-sm font-medium transition-colors ${isDarkMode ? 'hover:bg-zinc-800' : 'hover:bg-slate-200'}`}
                    >
                        {item.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

const ChartGrid: React.FC<ChartGridProps> = ({ isDarkMode, isFocusMode = false, onToggleFocus, isCustomizeLayoutOpen, onToggleCustomizeLayout }) => {
  // --- STATE & DEFAULTS ---
  const DEFAULT_LAYOUT: CustomLayoutItem[] = [
      { i: '1', x: 0, y: 0, w: 8, h: 10 },
      { i: '2', x: 8, y: 0, w: 4, h: 5 },
      { i: '3', x: 8, y: 5, w: 4, h: 5 },
  ];
  const DEFAULT_CHART_CONFIGS: Record<string, ChartConfig> = {
      '1': { id: '1', symbol: "FX:EURUSD", interval: "15" },
      '2': { id: '2', symbol: "FX:GBPUSD", interval: "60" },
      '3': { id: '3', symbol: "OANDA:XAUUSD", interval: "240" },
  };

  const [layouts, setLayouts] = useLocalStorage<Record<string, CustomLayoutItem[]>>('jfx_layouts_collection_v2', { 'Default': DEFAULT_LAYOUT });
  const [allChartConfigs, setAllChartConfigs] = useLocalStorage<Record<string, Record<string, ChartConfig>>>('jfx_charts_data_collection_v2', { 'Default': DEFAULT_CHART_CONFIGS });
  const [activeLayoutName, setActiveLayoutName] = useLocalStorage<string>('jfx_active_layout_name_v2', 'Default');
  const [isWatchlistVisible, setIsWatchlistVisible] = useState(false);
  
  
  const layout = useMemo(() => layouts[activeLayoutName] || DEFAULT_LAYOUT, [layouts, activeLayoutName, DEFAULT_LAYOUT]);
  const chartConfigs = useMemo(() => allChartConfigs[activeLayoutName] || DEFAULT_CHART_CONFIGS, [allChartConfigs, activeLayoutName, DEFAULT_CHART_CONFIGS]);
  
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const [gridWidth, setGridWidth] = useState(1200);

  useEffect(() => {
      if (!gridContainerRef.current) return;
      const resizeObserver = new ResizeObserver(entries => {
          for (let entry of entries) {
              setGridWidth(entry.contentRect.width);
          }
      });
      resizeObserver.observe(gridContainerRef.current);
      return () => resizeObserver.disconnect();
  }, []);

  // --- HANDLERS ---

  const handleLayoutSave = (newLayout: CustomLayoutItem[]) => {
      setLayouts(prev => ({ ...prev, [activeLayoutName]: newLayout }));
      
      const currentConfigs = allChartConfigs[activeLayoutName] || {};
      const newConfigs = { ...currentConfigs };
      newLayout.forEach(item => {
          if (!newConfigs[item.i]) {
              newConfigs[item.i] = { id: item.i, symbol: "FX:EURUSD", interval: "60" };
          }
      });
      setAllChartConfigs(prev => ({ ...prev, [activeLayoutName]: newConfigs }));
      // Call the prop to close the editor
      onToggleCustomizeLayout(false);
  };

  const updateChartConfig = (id: string, key: keyof ChartConfig, value: string) => {
      setAllChartConfigs(prev => ({
          ...prev,
          [activeLayoutName]: {
              ...prev[activeLayoutName],
              [id]: { ...(prev[activeLayoutName]?.[id] || {id}), [key]: value }
          }
      }));
  };

    const handleWatchlistSymbolClick = (symbol: string) => {
        // Find the first chart in the layout and update its symbol
        if (layout.length > 0) {
            const firstChartId = layout[0].i;
            updateChartConfig(firstChartId, 'symbol', symbol);
        }
    };
    
  const handleSelectPreset = (name: string) => {
      if (layouts[name]) {
          setActiveLayoutName(name);
      }
  };

  const handleSavePresetAs = (newName: string) => {
      setLayouts(prev => ({ ...prev, [newName]: layout }));
      setAllChartConfigs(prev => ({ ...prev, [newName]: chartConfigs }));
      setActiveLayoutName(newName);
  };
  
  const handleRenamePreset = (oldName: string, newName: string) => {
       const newLayouts = { ...layouts };
       newLayouts[newName] = newLayouts[oldName];
       delete newLayouts[oldName];
       setLayouts(newLayouts);
       
       const newConfigs = { ...allChartConfigs };
       newConfigs[newName] = newConfigs[oldName];
       delete newConfigs[oldName];
       setAllChartConfigs(newConfigs);
       
       setActiveLayoutName(newName);
  }

  const handleNewPreset = (name: string) => {
      const newBlankLayout = [{ i: '1', x: 0, y: 0, w: 12, h: 10 }];
      const newBlankConfig = { '1': { id: '1', symbol: "FX:EURUSD", interval: "60" } };
      setLayouts(prev => ({ ...prev, [name]: newBlankLayout }));
      setAllChartConfigs(prev => ({ ...prev, [name]: newBlankConfig }));
      setActiveLayoutName(name);
  };
  
  const handleDeletePreset = (name: string) => {
      if (Object.keys(layouts).length <= 1) return;
      const newLayouts = { ...layouts };
      delete newLayouts[name];
      setLayouts(newLayouts);
      
      const newConfigs = { ...allChartConfigs };
      delete newConfigs[name];
      setAllChartConfigs(newConfigs);
      
      if (activeLayoutName === name) {
          setActiveLayoutName(Object.keys(newLayouts)[0] || 'Default');
      }
  };

  const maxRow = Math.max(10, ...layout.map(i => i.y + i.h));
  const colWidth = gridWidth / GRID_COLS;

  return (
    <div className={`w-full h-full flex flex-col overflow-hidden ${isDarkMode ? 'bg-[#09090b]' : 'bg-slate-50'}`}>
        
        {!isFocusMode && (
            <div className={`h-16 shrink-0 flex items-center justify-between px-6 border-b z-20 ${isDarkMode ? 'bg-[#09090b] border-[#27272a]' : 'bg-white border-slate-200'}`}>
                <div className="flex items-center gap-4">
                    <h1 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Market Grid</h1>
                    <div className={`h-6 w-px ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-200'}`} />
                    <LayoutPresetsManager 
                        layouts={layouts}
                        activeLayoutName={activeLayoutName}
                        onSelect={handleSelectPreset}
                        onRename={handleRenamePreset}
                        onSaveAs={handleSavePresetAs}
                        onDelete={handleDeletePreset}
                        onNew={handleNewPreset}
                        isDarkMode={isDarkMode}
                    />
                    <button 
                        onClick={() => onToggleCustomizeLayout(true)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${isDarkMode ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-300' : 'border-slate-200 hover:bg-slate-100 text-slate-600'}`}
                    >
                        <Layout size={14} /> Customize
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => setIsWatchlistVisible(!isWatchlistVisible)}
                        className={`p-2 rounded-lg transition-colors ${isWatchlistVisible ? (isDarkMode ? 'bg-zinc-800 text-white' : 'bg-slate-200 text-slate-900') : (isDarkMode ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-slate-100 text-slate-500')}`}
                        title="Toggle Watchlist"
                    >
                        <Star size={20} />
                    </button>
                    <button 
                        onClick={onToggleFocus}
                        className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-slate-100 text-slate-500'}`}
                        title="Focus Mode"
                    >
                        {isFocusMode ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
                    </button>
                </div>
            </div>
        )}

        {isFocusMode && (
            <button 
                onClick={onToggleFocus}
                className="fixed top-4 right-4 z-50 p-3 rounded-full bg-zinc-900/80 backdrop-blur text-white border border-zinc-700 hover:bg-zinc-800 transition-all shadow-xl group"
            >
                <Minimize2 size={20} className="group-hover:scale-90 transition-transform" />
            </button>
        )}
        <div className="flex flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto custom-scrollbar relative p-2" ref={gridContainerRef}>
                <div 
                    className="relative w-full transition-all duration-300 ease-out"
                    style={{ height: maxRow * ROW_HEIGHT }}
                >
                    {layout.map(item => {
                        const config = chartConfigs?.[item.i] || { id: item.i, symbol: "FX:EURUSD", interval: "60" };
                        
                        return (
                            <div 
                                key={item.i}
                                className={`absolute transition-all duration-300 ease-out p-1`}
                                style={{
                                    left: item.x * colWidth,
                                    top: item.y * ROW_HEIGHT,
                                    width: item.w * colWidth,
                                    height: item.h * ROW_HEIGHT,
                                }}
                            >
                                <div className={`w-full h-full rounded-xl overflow-hidden border flex flex-col relative group ${isDarkMode ? 'bg-[#121215] border-[#27272a]' : 'bg-white border-slate-200 shadow-sm'}`}>
                                    
                                    <div className={`absolute top-0 left-0 right-0 p-2 flex justify-between items-start z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gradient-to-b ${isDarkMode ? 'from-black/80 via-black/40' : 'from-white/90 via-white/50'} to-transparent`}>
                                        <div className="flex items-center gap-2">
                                            <div className={`flex items-center px-2 py-1 rounded bg-black/50 backdrop-blur-md border border-white/10`}>
                                                <Search size={10} className="text-white/50 mr-2" />
                                                <input 
                                                    value={config.symbol}
                                                    onChange={(e) => updateChartConfig(item.i, 'symbol', e.target.value.toUpperCase())}
                                                    className="bg-transparent outline-none text-xs font-bold text-white w-20 uppercase"
                                                />
                                            </div>
                                            
                                            <select 
                                                value={config.interval}
                                                onChange={(e) => updateChartConfig(item.i, 'interval', e.target.value)}
                                                className="bg-black/50 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold py-1 px-2 rounded outline-none cursor-pointer"
                                            >
                                                {['1','3','5','15','30','60','240','D','W'].map(int => (
                                                    <option key={int} value={int} className="bg-zinc-900">{int}</option>
                                                ))}
                                            </select>
                                        </div>
                                        
                                        <div className="bg-black/50 backdrop-blur-md px-2 py-1 rounded text-[9px] font-mono text-white/50 border border-white/10">
                                            ID: {item.i}
                                        </div>
                                    </div>

                                    <div className="flex-1 w-full h-full bg-zinc-950">
                                        <TradingViewWidget 
                                            symbol={config.symbol} 
                                            theme={isDarkMode ? 'dark' : 'light'} 
                                            interval={config.interval}
                                            autosize={true}
                                        />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            {isWatchlistVisible && !isFocusMode && (
                <WatchlistPanel isDarkMode={isDarkMode} onSymbolClick={handleWatchlistSymbolClick} />
            )}
        </div>

        <LayoutEditor 
            isOpen={isCustomizeLayoutOpen}
            onClose={() => onToggleCustomizeLayout(false)}
            onSave={handleLayoutSave}
            initialLayout={layout}
            isDarkMode={isDarkMode}
            layoutName={activeLayoutName}
        />

    </div>
  );
};

export default ChartGrid;
